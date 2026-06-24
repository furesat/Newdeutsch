import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
export async function POST(request: Request){
  const event = await request.json();
  if (!supabase) return NextResponse.json({ queued: true, reason: 'Supabase env not configured' });
  const { error } = await supabase.from('offline_sync_logs').upsert({ client_event_id:event.id, entity_type:event.entityType, entity_id:event.entityId, operation:event.operation, payload:event.payload, sync_status:'synced', synced_at:new Date().toISOString() }, { onConflict: 'client_event_id' });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
