-- =============================================
-- CREATE TESTER ACCOUNT FOR WOOFPAL APP
-- =============================================
-- Run this SQL script in Supabase SQL Editor

-- Insert tester account with active subscription
INSERT INTO users (
    id,
    name,
    email,
    password,
    subscription_status,
    subscription_type,
    created_at,
    updated_at
) VALUES (
    '00000000-0000-0000-0000-000000000001',
    'Tester Account',
    'tester@woofpal.com',
    'tester123',
    'active',
    'premium',
    NOW(),
    NOW()
) ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    email = EXCLUDED.email,
    password = EXCLUDED.password,
    subscription_status = EXCLUDED.subscription_status,
    subscription_type = EXCLUDED.subscription_type,
    updated_at = NOW();

-- Verify the tester account was created/updated
SELECT 
    id,
    name,
    email,
    subscription_status,
    subscription_type,
    created_at,
    updated_at
FROM users 
WHERE id = '00000000-0000-0000-0000-000000000001';
