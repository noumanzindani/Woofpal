// =============================================
// SUPABASE EDGE FUNCTION: UPDATE SUBSCRIPTION
// =============================================
// This function handles subscription status updates (for webhooks)
// Deploy this as an edge function in Supabase

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface UpdateSubscriptionRequest {
  user_id: string;
  subscription_status: 'active' | 'inactive';
  subscription_type?: string;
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
    const { user_id, subscription_status, subscription_type }: UpdateSubscriptionRequest = await req.json()

    // Validate required fields
    if (!user_id || !subscription_status) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: user_id, subscription_status' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    if (!uuidRegex.test(user_id)) {
      return new Response(
        JSON.stringify({ error: 'Invalid user_id format. Must be a valid UUID' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Validate subscription status
    if (!['active', 'inactive'].includes(subscription_status)) {
      return new Response(
        JSON.stringify({ error: 'Invalid subscription_status. Must be "active" or "inactive"' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Check if user exists
    const { data: existingUser, error: checkError } = await supabaseClient
      .from('users')
      .select('id, email, subscription_status')
      .eq('id', user_id)
      .single()

    if (checkError || !existingUser) {
      return new Response(
        JSON.stringify({ error: 'User not found' }),
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Update subscription status
    const { data: updatedUser, error: updateError } = await supabaseClient
      .from('users')
      .update({
        subscription_status,
        subscription_type,
        updated_at: new Date().toISOString()
      })
      .eq('id', user_id)
      .select()
      .single()

    if (updateError) {
      console.error('Error updating subscription:', updateError)
      return new Response(
        JSON.stringify({ error: 'Failed to update subscription', details: updateError.message }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Return success response
    return new Response(
      JSON.stringify({ 
        success: true,
        message: 'Subscription status updated successfully',
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          subscription_status: updatedUser.subscription_status,
          subscription_type: updatedUser.subscription_type,
          updated_at: updatedUser.updated_at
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
