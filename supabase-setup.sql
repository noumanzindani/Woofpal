-- =============================================
-- SUPABASE DATABASE SETUP FOR WOOFPAL APP
-- =============================================

-- 1. CREATE USERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    subscription_status VARCHAR(20) DEFAULT 'inactive' CHECK (subscription_status IN ('active', 'inactive')),
    subscription_type VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CREATE INDEXES FOR BETTER PERFORMANCE
-- =============================================
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_subscription_status ON users(subscription_status);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- 3. CREATE UPDATED_AT TRIGGER FUNCTION
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 4. CREATE TRIGGER FOR UPDATED_AT
-- =============================================
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 5. ENABLE ROW LEVEL SECURITY (RLS)
-- =============================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- 6. CREATE RLS POLICIES
-- =============================================
-- Allow users to read their own data
CREATE POLICY "Users can read own data" ON users
    FOR SELECT USING (auth.uid()::text = id::text);

-- Allow users to update their own data
CREATE POLICY "Users can update own data" ON users
    FOR UPDATE USING (auth.uid()::text = id::text);

-- Allow users to delete their own data
CREATE POLICY "Users can delete own data" ON users
    FOR DELETE USING (auth.uid()::text = id::text);

-- Allow service role to do everything (for edge functions)
CREATE POLICY "Service role full access" ON users
    FOR ALL USING (auth.role() = 'service_role');

-- 7. GRANT PERMISSIONS
-- =============================================
GRANT ALL ON users TO authenticated;
GRANT ALL ON users TO service_role;
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT USAGE ON SCHEMA public TO service_role;

-- 8. CREATE SUBSCRIPTION STATUS VIEW (OPTIONAL)
-- =============================================
CREATE OR REPLACE VIEW user_subscription_status AS
SELECT 
    id,
    email,
    subscription_status,
    subscription_type,
    created_at,
    updated_at
FROM users;

-- 9. GRANT PERMISSIONS ON VIEW
-- =============================================
GRANT SELECT ON user_subscription_status TO authenticated;
GRANT SELECT ON user_subscription_status TO service_role;

-- 10. CREATE TESTER ACCOUNT
-- =============================================
-- Insert a permanent tester account with active subscription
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
    '00000000-0000-0000-0000-000000000001', -- Fixed UUID for tester account
    'Tester Account',
    'tester@woofpal.com',
    'tester123', -- Simple password for testing
    'active',
    'premium',
    NOW(),
    NOW()
) ON CONFLICT (id) DO UPDATE SET
    subscription_status = 'active',
    subscription_type = 'premium',
    updated_at = NOW();

-- 11. CREATE TESTER ACCOUNT VIEW (OPTIONAL)
-- =============================================
CREATE OR REPLACE VIEW tester_account AS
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

-- Grant permissions on tester account view
GRANT SELECT ON tester_account TO authenticated;
GRANT SELECT ON tester_account TO service_role;
