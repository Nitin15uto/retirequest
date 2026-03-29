import { createServerClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { getActiveEvent, getUpcomingEvent } from '@/lib/xpEvents';

export async function GET() {
  try {
    const event = await getActiveEvent();
    const upcoming = await getUpcomingEvent();
    return NextResponse.json({ event, upcoming });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Admin only - creating events
export async function POST(request: Request) {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  // Basic admin check - could be more sophisticated
  if (!user || user.email !== 'admin@retirequest.com') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { event_name, multiplier, starts_at, ends_at } = await request.json();

  const { data, error } = await supabase
    .from('xp_events')
    .insert({ event_name, multiplier, starts_at, ends_at })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
