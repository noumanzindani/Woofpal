// =============================================
// SUPABASE EDGE FUNCTION: WEBHOOK HANDLER
// =============================================
// This function handles Superwall webhook events
// Deploy this as an edge function in Supabase

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface SuperwallWebhookEvent {
  event: string;
  user_id: string;
  subscription_status: 'active' | 'inactive';
  subscription_type?: string;
  timestamp?: string;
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

    // Parse webhook payload
    const webhookData: SuperwallWebhookEvent = await req.json()

    console.log('Received webhook:', webhookData)

    // Validate required fields
    if (!webhookData.user_id || !webhookData.subscription_status) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: user_id, subscription_status' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Validate subscription status
    if (!['active', 'inactive'].includes(webhookData.subscription_status)) {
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
      .eq('id', webhookData.user_id)
      .single()

    if (checkError || !existingUser) {
      console.error('User not found:', webhookData.user_id)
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
        subscription_status: webhookData.subscription_status,
        subscription_type: webhookData.subscription_type,
        updated_at: new Date().toISOString()
      })
      .eq('id', webhookData.user_id)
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

    console.log('Subscription updated successfully:', {
      userId: webhookData.user_id,
      oldStatus: existingUser.subscription_status,
      newStatus: webhookData.subscription_status,
      event: webhookData.event
    })

    // Return success response
    return new Response(
      JSON.stringify({ 
        success: true,
        message: 'Webhook processed successfully',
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
    console.error('Unexpected error processing webhook:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})
