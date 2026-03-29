import { createServerClient } from './supabase/server';

export type ItemType = 'streak_shield' | 'xp_booster';

export async function getInventory(userId: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('user_inventory')
    .select('*')
    .eq('user_id', userId);
  
  if (error) throw error;
  return data;
}

export async function purchaseItem(userId: string, itemType: ItemType, cost: number) {
  const supabase = createServerClient();
  
  // 1. Check user XP
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('xp')
    .eq('id', userId)
    .single();
    
  if (profileError || !profile) throw new Error('User not found');
  if (profile.xp < cost) throw new Error('Not enough XP');
  
  // 2. Deduct XP
  const { error: deductError } = await supabase
    .from('profiles')
    .update({ xp: profile.xp - cost })
    .eq('id', userId);
    
  if (deductError) throw deductError;
  
  // 3. Add to inventory
  const { data: existing, error: fetchError } = await supabase
    .from('user_inventory')
    .select('*')
    .eq('user_id', userId)
    .eq('item_type', itemType)
    .single();
    
  if (existing) {
    const { error: updateError } = await supabase
      .from('user_inventory')
      .update({ quantity: existing.quantity + 1 })
      .eq('id', existing.id);
    if (updateError) throw updateError;
  } else {
    const { error: insertError } = await supabase
      .from('user_inventory')
      .insert({ user_id: userId, item_type: itemType, quantity: 1 });
    if (insertError) throw insertError;
  }
  
  return { success: true };
}

export async function useStreakShield(userId: string) {
  const supabase = createServerClient();
  
  // 1. Check if user has a shield
  const { data: inventory, error: invError } = await supabase
    .from('user_inventory')
    .select('*')
    .eq('user_id', userId)
    .eq('item_type', 'streak_shield')
    .single();
    
  if (invError || !inventory || inventory.quantity <= 0) {
    throw new Error('No streak shields in inventory');
  }
  
  // 2. Consume shield
  const { error: consumeError } = await supabase
    .from('user_inventory')
    .update({ quantity: inventory.quantity - 1 })
    .eq('id', inventory.id);
    
  if (consumeError) throw consumeError;
  
  // 3. Update profile to set shield active
  const activeUntil = new Date();
  activeUntil.setDate(activeUntil.getDate() + 1); // Protect for 1 day
  
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ streak_shield_active_until: activeUntil.toISOString() })
    .eq('id', userId);
    
  if (profileError) throw profileError;
  
  return { success: true, activeUntil };
}
