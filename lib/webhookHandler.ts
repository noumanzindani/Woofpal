import { userService } from './userService';

export interface SuperwallWebhookEvent {
  event: string;
  user_id: string;
  subscription_status: 'active' | 'inactive';
  subscription_type?: string;
  timestamp: string;
}

/**
 * Handle Superwall webhook events for subscription status updates
 * This would typically be called from your backend when receiving webhooks from Superwall
 */
export class WebhookHandler {
  /**
   * Process Superwall webhook event
   */
  static async handleSubscriptionEvent(event: SuperwallWebhookEvent): Promise<boolean> {
    try {
      console.log('[WebhookHandler] Processing subscription event:', event);
      
      const { user_id, subscription_status, subscription_type } = event;
      
      // Update user subscription status in Supabase
      const success = await userService.updateSubscriptionStatus(
        user_id,
        subscription_status,
        subscription_type
      );
      
      if (success) {
        console.log('[WebhookHandler] Subscription status updated successfully:', {
          userId: user_id,
          status: subscription_status,
          type: subscription_type
        });
      } else {
        console.error('[WebhookHandler] Failed to update subscription status');
      }
      
      return success;
    } catch (error) {
      console.error('[WebhookHandler] Error processing webhook event:', error);
      return false;
    }
  }

  /**
   * Handle subscription activated event
   */
  static async handleSubscriptionActivated(userId: string, subscriptionType?: string): Promise<boolean> {
    return this.handleSubscriptionEvent({
      event: 'subscription_activated',
      user_id: userId,
      subscription_status: 'active',
      subscription_type: subscriptionType,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Handle subscription cancelled event
   */
  static async handleSubscriptionCancelled(userId: string): Promise<boolean> {
    return this.handleSubscriptionEvent({
      event: 'subscription_cancelled',
      user_id: userId,
      subscription_status: 'inactive',
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Handle subscription expired event
   */
  static async handleSubscriptionExpired(userId: string): Promise<boolean> {
    return this.handleSubscriptionEvent({
      event: 'subscription_expired',
      user_id: userId,
      subscription_status: 'inactive',
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Handle subscription renewed event
   */
  static async handleSubscriptionRenewed(userId: string, subscriptionType?: string): Promise<boolean> {
    return this.handleSubscriptionEvent({
      event: 'subscription_renewed',
      user_id: userId,
      subscription_status: 'active',
      subscription_type: subscriptionType,
      timestamp: new Date().toISOString()
    });
  }
}

/**
 * Example webhook endpoint handler (for your backend)
 * This is how you would handle Superwall webhooks in your backend
 */
export const exampleWebhookEndpoint = `
// Example Express.js webhook endpoint
app.post('/webhook/superwall', async (req, res) => {
  try {
    const { event, user_id, subscription_status, subscription_type } = req.body;
    
    // Verify webhook signature (recommended for production)
    // const signature = req.headers['x-superwall-signature'];
    // if (!verifyWebhookSignature(signature, req.body)) {
    //   return res.status(401).send('Unauthorized');
    // }
    
    const success = await WebhookHandler.handleSubscriptionEvent({
      event,
      user_id,
      subscription_status,
      subscription_type,
      timestamp: new Date().toISOString()
    });
    
    if (success) {
      res.status(200).send('OK');
    } else {
      res.status(500).send('Internal Server Error');
    }
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).send('Internal Server Error');
  }
});
`;

export { WebhookHandler };
