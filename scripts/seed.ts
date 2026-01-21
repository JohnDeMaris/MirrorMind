/**
 * Seed script for books and frameworks
 * Reads SQL file and executes it via Supabase
 *
 * Usage: npx ts-node scripts/seed.ts
 * Or: npm run seed (if added to package.json)
 *
 * Note: For production use, run the SQL directly in Supabase SQL Editor
 */

import { readFileSync } from 'fs';
import { join } from 'path';
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_KEY environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seed() {
  console.log('Starting seed process...');

  try {
    const sqlPath = join(__dirname, '../supabase/seed/books_frameworks.sql');
    const sql = readFileSync(sqlPath, 'utf-8');

    console.log('Read SQL file successfully');
    console.log('Seeding books and frameworks...');

    // Note: Supabase doesn't have a built-in exec_sql RPC by default
    // For programmatic execution, we need to either:
    // 1. Run the SQL directly in Supabase SQL Editor (recommended)
    // 2. Create a custom RPC function in Supabase
    // 3. Use individual insert operations

    // Attempting RPC call (requires custom function in Supabase)
    const { error } = await supabase.rpc('exec_sql', { sql_string: sql });

    if (error) {
      if (error.message?.includes('function') && error.message?.includes('does not exist')) {
        console.log('\nThe exec_sql RPC function is not available.');
        console.log('Please run the SQL file directly in Supabase SQL Editor:');
        console.log(`  File: ${sqlPath}`);
        console.log('\nAlternatively, create the exec_sql function in Supabase:');
        console.log(`
CREATE OR REPLACE FUNCTION exec_sql(sql_string TEXT)
RETURNS VOID AS $$
BEGIN
  EXECUTE sql_string;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
        `);
        process.exit(1);
      }

      console.error('Seed failed:', error);
      process.exit(1);
    }

    console.log('Seed completed successfully!');
    console.log('- 5 books inserted');
    console.log('- 9 frameworks inserted');
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
