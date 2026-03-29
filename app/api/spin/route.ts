import { createServerClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { SPIN_PRIZES, Prize } from '@/lib/spinPrizes';

export async function POST(request: Request) {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { prizeId } = await request.json();
  const prize = SPIN_PRIZES.find(p => p.id === prizeId);
  
  if (!prize) return NextResponse.json({ error: 'Invalid prize' }, { status: 400 });

  // 1. Check if user already span today
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('last_spin_at, xp, streak_shield_active_until')
    .eq('id', user.id)
    .single();

  if (profileError) return NextResponse.json({ error: profileError.message }, { status: 500 });
  
  const now = new Date();
  if (profile.last_spin_at && new Date(profile.last_spin_at).toDateString() === now.toDateString()) {
    return NextResponse.json({ error: 'Already span today' }, { status: 400 });
  }

  // 2. Process prize
  const updates: any = { last_spin_at: now.toISOString() };
  
  if (prize.type === 'xp') {
    updates.xp = (profile.xp || 0) + (prize.value as number);
  } else if (prize.type === 'item') {
    // Add to inventory
    const { data: existing } = await supabase
      .from('user_inventory')
      .select('*')
      .eq('user_id', user.id)
      .eq('item_type', prize.value)
      .single();
      
    if (existing) {
      await supabase.from('user_inventory').update({ quantity: existing.quantity + 1 }).eq('id', existing.id);
    } else {
      await supabase.from('user_inventory').insert({ user_id: user.id, item_type: prize.value, quantity: 1 });
    }
  } else if (prize.type === 'badge') {
    // Search for badge ID by name or criteria
    const { data: badgeData } = await supabase.from('badges').select('id').eq('name', 'Lucky Spinner').single();
    if (badgeData) {
      await supabase.from('user_badges').upsert({ user_id: user.id, badge_id: badgeData.id });
    }
  }

  // 3. Update profile
  const { data: newProfile, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', user.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, newProfile });
}
