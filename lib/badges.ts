import { createServerClient } from './supabase/server';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  criteria_type: 'streak' | 'xp' | 'savings' | 'quest';
  criteria_value: number;
}

export async function checkAndAwardBadges(userId: string) {
  const supabase = createServerClient();
  
  // 1. Get user profile data
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('xp, level, streak, total_chat_xp')
    .eq('id', userId)
    .single();
    
  if (profileError || !profile) return [];
  
  // 2. Get user current badges
  const { data: userBadges, error: userBadgesError } = await supabase
    .from('user_badges')
    .select('badge_id')
    .eq('user_id', userId);
    
  const userBadgeIds = new Set(userBadges?.map(b => b.badge_id) || []);
  
  // 3. Get all available badges
  const { data: allBadges, error: allBadgesError } = await supabase
    .from('badges')
    .select('*');
    
  if (allBadgesError || !allBadges) return [];
  
  const newlyAwarded: Badge[] = [];
  
  for (const badge of allBadges) {
    if (userBadgeIds.has(badge.id)) continue;
    
    let isEligible = false;
    
    switch (badge.criteria_type) {
      case 'xp':
        if ((profile.xp + (profile.level * 500)) >= badge.criteria_value) isEligible = true;
        break;
      case 'streak':
        if (profile.streak >= badge.criteria_value) isEligible = true;
        break;
      case 'savings':
        // Example logic
        isEligible = true; // Simplified for now
        break;
      case 'quest':
        // Check completed quests
        const { count } = await supabase
          .from('user_quests')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', userId)
          .not('completed_at', 'is', null);
        if ((count || 0) >= badge.criteria_value) isEligible = true;
        break;
    }
    
    if (isEligible) {
      const { error: insertError } = await supabase
        .from('user_badges')
        .insert({ user_id: userId, badge_id: badge.id });
        
      if (!insertError) newlyAwarded.push(badge);
    }
  }
  
  return newlyAwarded;
}

export async function getUserBadges(userId: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('user_badges')
    .select('*, badges(*)')
    .eq('user_id', userId);
    
  if (error) throw error;
  return data;
}
