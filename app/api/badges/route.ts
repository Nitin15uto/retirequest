import { createServerClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { checkAndAwardBadges, getUserBadges } from '@/lib/badges';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  
  if (!userId) return NextResponse.json({ error: 'User ID required' }, { status: 400 });

  try {
    const data = await getUserBadges(userId);
    // Format to simplify
    const badges = data.map((b: any) => ({
      ...b.badges,
      unlocked_at: b.unlocked_at
    }));
    return NextResponse.json(badges);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const newlyAwarded = await checkAndAwardBadges(user.id);
    return NextResponse.json({ newlyAwarded });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
