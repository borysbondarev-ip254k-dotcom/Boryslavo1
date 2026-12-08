import { dataSource } from './dataSource.js';
import { supabaseAuthService } from './supabaseAuthService.js';
import { mockAuthService } from './mockAuthService.js';

// Supabase — лише коли він налаштований; в інших режимах працює локальний демо-варіант.
export const authService = dataSource === 'supabase' ? supabaseAuthService : mockAuthService;
