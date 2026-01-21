/**
 * MirrorMind Database Service
 * Handles database connections and operations via Supabase
 */

export { supabase, checkDatabaseHealth } from './client.js';
export { default as supabaseClient } from './client.js';

// Repositories
export { messageRepository } from './repositories/messageRepository.js';
export { userRepository } from './repositories/userRepository.js';
