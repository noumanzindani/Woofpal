// =============================================
// SUPABASE EDGE FUNCTION: TESTER LOGIN
// =============================================
// This function handles tester account login for testing purposes
// Deploy this as an edge function in Supabase

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface TesterLoginRequest {
  email: string;
  password: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Create Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Parse request body
    const { email, password }: TesterLoginRequest = await req.json()

    // Validate required fields
    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: email, password' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Check if this is the tester account
    if (email !== 'tester@woofpal.com' || password !== 'tester123') {
      return new Response(
        JSON.stringify({ error: 'Invalid tester credentials' }),
        { 
          status: 401, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Get tester account from database
    const { data: testerAccount, error: fetchError } = await supabaseClient
      .from('users')
      .select('*')
      .eq('email', 'tester@woofpal.com')
      .single()

    if (fetchError || !testerAccount) {
      return new Response(
        JSON.stringify({ error: 'Tester account not found' }),
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Ensure tester account always has active subscription
    if (testerAccount.subscription_status !== 'active') {
      const { error: updateError } = await supabaseClient
        .from('users')
        .update({
          subscription_status: 'active',
          subscription_type: 'premium',
          updated_at: new Date().toISOString()
        })
        .eq('id', testerAccount.id)

      if (updateError) {
        console.error('Error updating tester account:', updateError)
      }
    }

    // Return tester account data
    return new Response(
      JSON.stringify({ 
        success: true,
        message: 'Tester login successful',
        user: {
          id: testerAccount.id,
          name: testerAccount.name,
          email: testerAccount.email,
          subscription_status: 'active', // Always active for tester
          subscription_type: 'premium',
          created_at: testerAccount.created_at,
          updated_at: testerAccount.updated_at
        }
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Unexpected error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})
