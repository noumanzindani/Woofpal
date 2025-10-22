# 🗄️ SUPABASE SETUP INSTRUCTIONS

## 📋 **STEP 1: CREATE DATABASE TABLE**

1. **Go to your Supabase Dashboard**
   - Visit: https://supabase.com/dashboard
   - Select your project: `azkiqhynhpkmmlxqaioe`

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Run the SQL Setup Script**
   - Copy and paste the entire content from `supabase-setup.sql`
   - Click "Run" to execute the script
   - This will create the `users` table with all required columns

## 🚀 **STEP 2: DEPLOY EDGE FUNCTIONS**

### **Function 1: Create User**
1. **Go to Edge Functions**
   - Click on "Edge Functions" in the left sidebar
   - Click "Create a new function"

2. **Function Details**
   - **Name**: `create-user`
   - **Description**: "Create new user account"

3. **Deploy Function**
   - Copy the content from `supabase-edge-functions/create-user.ts`
   - Paste it into the function editor
   - Click "Deploy"

### **Function 2: Delete User**
1. **Create New Function**
   - **Name**: `delete-user`
   - **Description**: "Delete user account"

2. **Deploy Function**
   - Copy the content from `supabase-edge-functions/delete-user.ts`
   - Paste it into the function editor
   - Click "Deploy"

### **Function 3: Get Subscription Status**
1. **Create New Function**
   - **Name**: `get-subscription-status`
   - **Description**: "Get user subscription status"

2. **Deploy Function**
   - Copy the content from `supabase-edge-functions/get-subscription-status.ts`
   - Paste it into the function editor
   - Click "Deploy"

### **Function 4: Update Subscription**
1. **Create New Function**
   - **Name**: `update-subscription`
   - **Description**: "Update user subscription status"

2. **Deploy Function**
   - Copy the content from `supabase-edge-functions/update-subscription.ts`
   - Paste it into the function editor
   - Click "Deploy"

### **Function 5: Webhook Handler**
1. **Create New Function**
   - **Name**: `webhook-handler`
   - **Description**: "Handle Superwall webhook events"

2. **Deploy Function**
   - Copy the content from `supabase-edge-functions/webhook-handler.ts`
   - Paste it into the function editor
   - Click "Deploy"

### **Function 6: Tester Login**
1. **Create New Function**
   - **Name**: `tester-login`
   - **Description**: "Login as tester account with active subscription"

2. **Deploy Function**
   - Copy the content from `supabase-edge-functions/tester-login.ts`
   - Paste it into the function editor
   - Click "Deploy"

## 🔗 **STEP 3: UPDATE APP TO USE EDGE FUNCTIONS**

After deploying the functions, you'll need to update your app to use them:

### **Update Supabase Configuration**
```typescript
// In lib/supabase.ts - Add edge function URLs
const SUPABASE_URL = 'https://azkiqhynhpkmmlxqaioe.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

// Edge function URLs
const EDGE_FUNCTION_URLS = {
  CREATE_USER: `${SUPABASE_URL}/functions/v1/create-user`,
  DELETE_USER: `${SUPABASE_URL}/functions/v1/delete-user`,
  GET_SUBSCRIPTION_STATUS: `${SUPABASE_URL}/functions/v1/get-subscription-status`,
  UPDATE_SUBSCRIPTION: `${SUPABASE_URL}/functions/v1/update-subscription`,
  WEBHOOK_HANDLER: `${SUPABASE_URL}/functions/v1/webhook-handler`
};
```

## 🧪 **STEP 4: TEST THE SETUP**

### **Test Database Table**
1. Go to "Table Editor" in Supabase
2. Select the `users` table
3. You should see the tester account: `tester@woofpal.com`
4. Try inserting a test record manually

### **Test Edge Functions**
1. Go to "Edge Functions" in Supabase
2. Click on each function
3. Use the "Invoke" tab to test with sample data

### **Test from App**
1. **Test Tester Account**: Click "🔑 Login as Tester" button
2. **Test Regular Flow**: Use the "Skip Questionnaire" button
3. **Test Account Creation**: Create a new account
4. **Test Database**: Check if users appear in Supabase database
5. **Test Subscription Polling**: Verify 1-minute monitoring works
6. **Test Account Deletion**: Delete account from settings

### **Tester Account Details**
- **Email**: `tester@woofpal.com`
- **Password**: `tester123`
- **Subscription**: Always `active`
- **Type**: `premium`
- **ID**: `00000000-0000-0000-0000-000000000001`

## 🔧 **STEP 5: WEBHOOK CONFIGURATION**

### **Superwall Webhook Setup**
1. **In Superwall Dashboard**
   - Go to your Superwall project
   - Navigate to "Webhooks" section
   - Add webhook URL: `https://azkiqhynhpkmmlxqaioe.supabase.co/functions/v1/webhook-handler`

2. **Webhook Events to Configure**
   - Subscription Activated
   - Subscription Cancelled
   - Subscription Expired
   - Subscription Renewed

## 📊 **MONITORING & DEBUGGING**

### **Check Logs**
1. **Edge Functions Logs**
   - Go to "Edge Functions" → Select function → "Logs" tab

2. **Database Logs**
   - Go to "Logs" in Supabase dashboard
   - Check for any errors

### **Test Subscription Polling**
1. Create a user account
2. Check subscription status in database
3. Change status from "active" to "inactive"
4. Verify app redirects to locked page

## ✅ **VERIFICATION CHECKLIST**

- [ ] Database table created with all columns
- [ ] All 5 edge functions deployed successfully
- [ ] App can create users via edge function
- [ ] App can delete users via edge function
- [ ] Subscription status polling works
- [ ] Webhook handler receives Superwall events
- [ ] App redirects to locked page when subscription expires

## 🚨 **TROUBLESHOOTING**

### **Common Issues**
1. **CORS Errors**: Check edge function CORS headers
2. **Authentication Errors**: Verify service role key
3. **Database Errors**: Check RLS policies
4. **Webhook Errors**: Verify webhook URL and payload format

### **Debug Steps**
1. Check Supabase logs
2. Test edge functions individually
3. Verify database permissions
4. Check network connectivity
