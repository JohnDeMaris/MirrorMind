/**
 * MirrorMind Supabase Client
 * Configures and exports the Supabase client with credentials from environment
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import config from '../../config/index.js';

/**
 * Supabase client instance configured with service key for server-side operations
 * Uses service key which bypasses Row Level Security - use only on server-side
 */
export const supabase: SupabaseClient = createClient(
  config.supabase.url,
  config.supabase.serviceKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

/**
 * Checks database connectivity by performing a simple query
 * @returns Promise<boolean> - true if database is reachable, false otherwise
 */
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    // Perform a simple query to verify connectivity
    // Using a lightweight query that works on any Supabase project
    const { error } = await supabase.from('_health_check').select('*').limit(1);

    // If table doesn't exist, that's fine - we just want to verify connectivity
    // A connection error would throw or return a specific error code
    if (error && error.code === 'PGRST116') {
      // Table doesn't exist but connection works
      return true;
    }

    if (error && error.message?.includes('connection')) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export default supabase;
