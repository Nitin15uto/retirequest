import { createServerClient } from './supabase/server';

export async function getActiveEvent() {
  const supabase = createServerClient();
  const now = new Date().toISOString();
  
  const { data, error } = await supabase
    .from('xp_events')
    .select('*')
    .lte('starts_at', now)
    .gte('ends_at', now)
    .single();
    
  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

export async function getUpcomingEvent() {
  const supabase = createServerClient();
  const now = new Date().toISOString();
  
  const { data, error } = await supabase
    .from('xp_events')
    .select('*')
    .gt('starts_at', now)
    .order('starts_at', { ascending: true })
    .limit(1)
    .single();
    
  if (error && error.code !== 'PGRST116') throw error;
  return data;
}
