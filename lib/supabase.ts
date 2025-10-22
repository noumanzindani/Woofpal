import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://azkiqhynhpkmmlxqaioe.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF6a2lxaHluaHBrbW1seHFhaW9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA0NDk3MjcsImV4cCI6MjA3NjAyNTcyN30.fgLuX2FvJbgVBiVXSI4QUfjXA6ktpJuzv_Ig03o9Zr0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Edge function URLs
export const EDGE_FUNCTION_URLS = {
  CREATE_USER: `${SUPABASE_URL}/functions/v1/create-user`,
  DELETE_USER: `${SUPABASE_URL}/functions/v1/delete-user`,
  GET_SUBSCRIPTION_STATUS: `${SUPABASE_URL}/functions/v1/get-subscription-status`,
  UPDATE_SUBSCRIPTION: `${SUPABASE_URL}/functions/v1/update-subscription`,
  WEBHOOK_HANDLER: `${SUPABASE_URL}/functions/v1/webhook-handler`,
  TESTER_LOGIN: `${SUPABASE_URL}/functions/v1/tester-login`
};

// Tester account credentials
export const TESTER_ACCOUNT = {
  EMAIL: 'tester@woofpal.com',
  PASSWORD: 'tester123',
  ID: '00000000-0000-0000-0000-000000000001'
};

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  subscription_status: 'active' | 'inactive';
  subscription_type?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  subscription_status?: 'active' | 'inactive';
  subscription_type?: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  password?: string;
  subscription_status?: 'active' | 'inactive';
  subscription_type?: string;
}
