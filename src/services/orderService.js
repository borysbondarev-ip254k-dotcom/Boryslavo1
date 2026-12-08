import { dataSource, apiBase } from './dataSource.js';
import { supabaseOrderService } from './supabaseOrderService.js';
import { mockOrderService } from './mockOrderService.js';
import { createApiOrderService } from './apiOrderService.js';

function selectService() {
  if (dataSource === 'supabase') return supabaseOrderService;
  if (dataSource === 'api') return createApiOrderService(apiBase);
  return mockOrderService;
}

export const orderService = selectService();
