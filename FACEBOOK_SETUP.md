# Facebook SDK Integration Guide

This guide will help you complete the Facebook SDK setup for WoofPal.

## Prerequisites

1. A Facebook Developer account (create one at https://developers.facebook.com/)
2. A Facebook App created in the Facebook Developer Console

## Step 1: Create a Facebook App

1. Go to https://developers.facebook.com/apps/
2. Click "Create App"
3. Select "Business" as the app type
4. Fill in your app details:
   - App Name: WoofPal
   - App Contact Email: your-email@example.com
5. Click "Create App"

## Step 2: Get Your Facebook App ID and Client Token

1. In your Facebook App dashboard, go to **Settings** > **Basic**
2. Copy your **App ID** (it looks like: `1234567890123456`)
3. Copy your **App Secret** (click "Show" to reveal it)
4. Go to **Settings** > **Advanced**
5. Find your **Client Token** (if not visible, you may need to generate one)

## Step 3: Configure Your App

1. Open `app.json` in your project
2. Replace all instances of `YOUR_FACEBOOK_APP_ID` with your actual Facebook App ID
3. Replace all instances of `YOUR_FACEBOOK_CLIENT_TOKEN` with your actual Client Token
4. Replace `fbYOUR_FACEBOOK_APP_ID` in the URL scheme with `fb` followed by your App ID (e.g., `fb1234567890123456`)

### Example Configuration

```json
{
  "expo": {
    "extra": {
      "facebookAppId": "1234567890123456",
      "facebookClientToken": "your_client_token_here"
    },
    "ios": {
      "infoPlist": {
        "FacebookAppID": "1234567890123456",
        "FacebookClientToken": "your_client_token_here",
        "CFBundleURLTypes": [
          {
            "CFBundleURLSchemes": ["fb1234567890123456"]
          }
        ]
      }
    },
    "android": {
      "facebookAppId": "1234567890123456"
    }
  }
}
```

## Step 4: Configure iOS Settings

1. In your Facebook App dashboard, go to **Settings** > **Basic**
2. Click "Add Platform" and select "iOS"
3. Enter your iOS Bundle ID: `app.rork.woofpal`
4. Save changes

## Step 5: Configure Android Settings

1. In your Facebook App dashboard, go to **Settings** > **Basic**
2. Click "Add Platform" and select "Android"
3. Enter your Android Package Name: `app.rork.woofpal`
4. Enter your Class Name: `com.facebook.FacebookActivity`
5. Save changes

## Step 6: Enable Facebook Analytics

1. In your Facebook App dashboard, go to **Analytics** > **Events Manager**
2. Make sure "App Events" is enabled
3. Your app will automatically start sending events once configured

## Step 7: Test Your Integration

After building your app with the Facebook SDK:

1. Install the app on a device
2. Complete a signup or subscription purchase
3. Check Facebook Events Manager (https://www.facebook.com/events_manager2/) to see if events are being received

## Events Being Tracked

The following events are automatically tracked:

- **fb_mobile_activate_app** - When the app is opened
- **fb_mobile_complete_registration** - When a user signs up
- **fb_mobile_subscribe** - When a user purchases a subscription
- **fb_mobile_restore_purchase** - When a user restores a purchase
- **fb_mobile_content_view** - When a user views subscription plans

## Custom Events

You can track custom events using the `facebookService`:

```typescript
import { facebookService } from '@/lib/facebookService';

// Log a custom event
facebookService.logEvent('custom_event_name', {
  parameter1: 'value1',
  parameter2: 'value2',
});

// Log a purchase
facebookService.logPurchase(9.99, 'USD', {
  content_name: 'Product Name',
});

// Log a subscription
facebookService.logSubscription(9.99, 'USD', {
  subscription_period: 'monthly',
});
```

## Troubleshooting

### Events Not Appearing in Events Manager

1. **Check App ID**: Make sure your App ID is correctly set in `app.json`
2. **Wait 24 hours**: Events may take up to 24 hours to appear in Events Manager
3. **Check Test Events**: Go to Events Manager > Test Events to see real-time events
4. **Verify SDK Initialization**: Check console logs for `[FacebookService] Facebook SDK initialized successfully`

### Build Errors

1. **Clean build**: Run `npx expo prebuild --clean` to regenerate native code
2. **Reinstall dependencies**: Run `npm install --legacy-peer-deps`
3. **Check plugin configuration**: Ensure the Facebook plugin is correctly configured in `app.json`

## Additional Resources

- [Facebook SDK for React Native Documentation](https://github.com/thebergamo/react-native-fbsdk-next)
- [Facebook Events Manager](https://www.facebook.com/events_manager2/)
- [Facebook App Events Documentation](https://developers.facebook.com/docs/app-events)

## Important Notes

- **Privacy**: Make sure to comply with Facebook's data policies and your local privacy laws
- **User Consent**: Consider implementing user consent for data tracking where required
- **Testing**: Use Facebook's Test Events feature to verify events are being sent correctly before going live





