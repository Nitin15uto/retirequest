import { createServerClient } from './supabase/server';

export async function getGlobalLeaderboard() {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, level, weekly_xp')
    .order('weekly_xp', { ascending: false })
    .limit(100);
    
  if (error) throw error;
  return data;
}

export async function getFriendsLeaderboard(userId: string) {
  const supabase = createServerClient();
  
  // Get list of followed users
  const { data: followed, error: followError } = await supabase
    .from('follows')
    .select('following_id')
    .eq('follower_id', userId);
    
  if (followError) throw followError;
  
  const followingIds = followed.map(f => f.following_id);
  followingIds.push(userId); // Include self
  
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, level, weekly_xp')
    .in('id', followingIds)
    .order('weekly_xp', { ascending: false });
    
  if (error) throw error;
  return data;
}
