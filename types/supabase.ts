// types/supabase.ts

export type RealtimeSubscribeStatus = 
  | 'SUBSCRIBED' 
  | 'CHANNEL_ERROR' 
  | 'TIMED_OUT' 
  | 'CLOSED';