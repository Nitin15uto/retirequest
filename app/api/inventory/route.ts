import { createServerClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { purchaseItem, useStreakShield } from '@/lib/inventory';

export async function GET() {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('user_inventory')
    .select('*')
    .eq('user_id', user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { action, itemType, cost } = await request.json();

  try {
    if (action === 'purchase') {
      const result = await purchaseItem(user.id, itemType, cost);
      return NextResponse.json(result);
    } else if (action === 'use') {
      if (itemType === 'streak_shield') {
        const result = await useStreakShield(user.id);
        return NextResponse.json(result);
      }
    }
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
