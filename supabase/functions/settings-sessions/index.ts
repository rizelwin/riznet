import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

interface GeoLocation {
  ip: string;
  city?: string;
  region?: string;
  country?: string;
  country_code?: string;
  postal?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
  asn?: string;
  org?: string;
  isp?: string;
}

async function fetchGeoLocation(ip: string): Promise<GeoLocation | null> {
  try {
    const response = await fetch(`https://ipapi.co/${ip}/json/`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function parseUserAgent(userAgent: string) {
  const result = {
    browser: 'Unknown',
    browser_version: '',
    os: 'Unknown',
    os_version: '',
    device_type: 'desktop' as const,
    device_brand: 'Unknown',
    device_model: 'Unknown',
  };

  if (/Chrome\/(\d+)/.test(userAgent)) {
    result.browser = 'Chrome';
    result.browser_version = userAgent.match(/Chrome\/([\d.]+)/)?.[1] || '';
  } else if (/Firefox\/(\d+)/.test(userAgent)) {
    result.browser = 'Firefox';
    result.browser_version = userAgent.match(/Firefox\/([\d.]+)/)?.[1] || '';
  } else if (/Safari\/(\d+)/.test(userAgent) && !/Chrome/.test(userAgent)) {
    result.browser = 'Safari';
    result.browser_version = userAgent.match(/Version\/([\d.]+)/)?.[1] || '';
  } else if (/Edg\/(\d+)/.test(userAgent)) {
    result.browser = 'Edge';
    result.browser_version = userAgent.match(/Edg\/([\d.]+)/)?.[1] || '';
  }

  if (/Windows NT (\d+\.\d+)/.test(userAgent)) {
    result.os = 'Windows';
    const version = userAgent.match(/Windows NT (\d+\.\d+)/)?.[1];
    result.os_version = version === '10.0' ? '10/11' : version || '';
  } else if (/Mac OS X (\d+[._]\d+)/.test(userAgent)) {
    result.os = 'macOS';
    result.os_version = userAgent.match(/Mac OS X (\d+[._]\d+)/)?.[1]?.replace('_', '.') || '';
  } else if (/Android (\d+)/.test(userAgent)) {
    result.os = 'Android';
    result.os_version = userAgent.match(/Android (\d+)/)?.[1] || '';
    result.device_type = 'mobile';
  } else if (/iPhone OS (\d+_\d+)/.test(userAgent)) {
    result.os = 'iOS';
    result.os_version = userAgent.match(/iPhone OS (\d+_\d+)/)?.[1]?.replace('_', '.') || '';
    result.device_type = 'mobile';
  } else if (/Linux/.test(userAgent)) {
    result.os = 'Linux';
    result.os_version = 'Unknown';
  }

  if (/iPad/.test(userAgent)) {
    result.device_type = 'tablet';
    result.device_brand = 'Apple';
    result.device_model = 'iPad';
  } else if (/iPhone/.test(userAgent)) {
    result.device_type = 'mobile';
    result.device_brand = 'Apple';
    result.device_model = 'iPhone';
  } else if (/SM-/.test(userAgent)) {
    result.device_type = 'mobile';
    result.device_brand = 'Samsung';
    result.device_model = userAgent.match(/SM-([A-Z0-9]+)/)?.[1] || 'Galaxy';
  } else if (/Redmi|Mi/.test(userAgent)) {
    result.device_type = 'mobile';
    result.device_brand = 'Xiaomi';
    result.device_model = userAgent.match(/(Redmi|Mi)\s*([A-Z0-9]+)/i)?.[0] || 'Unknown';
  }

  return result;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Missing authorization header');
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    );

    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'list': {
        await supabase.rpc('revoke_expired_sessions');

        const { data: sessions, error } = await supabase
          .from('user_sessions')
          .select('*')
          .eq('user_id', user.id)
          .is('revoked_at', null)
          .order('is_current', { ascending: false })
          .order('last_active_at', { ascending: false });

        if (error) throw error;

        const formattedSessions = (sessions || []).map((session) => ({
          ...session,
          location: {
            country: session.country || 'Unknown',
            country_code: session.country_code || 'XX',
            region: session.region || 'Unknown',
            city: session.city || 'Unknown',
            postal_code: session.postal_code,
            latitude: session.latitude || 0,
            longitude: session.longitude || 0,
            accuracy: session.accuracy,
            isp: session.isp,
            organization: session.organization,
            asn: session.asn,
            connection_type: session.connection_type,
          },
        }));

        return new Response(
          JSON.stringify({ data: formattedSessions }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'create': {
        const body = await req.json();
        const {
          token_hash,
          ip_address,
          user_agent,
          login_method,
        } = body;

        if (!token_hash || !ip_address || !user_agent || !login_method) {
          throw new Error('Missing required fields');
        }

        const parsedUA = parseUserAgent(user_agent);
        const geo = await fetchGeoLocation(ip_address);

        const { data: existingSessions } = await supabase
          .from('user_sessions')
          .select('id')
          .eq('user_id', user.id)
          .eq('is_current', true);

        if (existingSessions && existingSessions.length > 0) {
          await supabase
            .from('user_sessions')
            .update({ is_current: false })
            .in('id', existingSessions.map(s => s.id));
        }

        const threatLevel = supabase.rpc('detect_threat_level', {
          p_ip_country: geo?.country_code || null,
          p_user_country: user.user_metadata?.country || 'ID',
          p_is_trusted: false,
          p_login_method: login_method,
        });

        const { data: session, error } = await supabase
          .from('user_sessions')
          .insert({
            user_id: user.id,
            token_hash,
            ip_address,
            user_agent,
            browser: parsedUA.browser,
            browser_version: parsedUA.browser_version,
            os: parsedUA.os,
            os_version: parsedUA.os_version,
            device_type: parsedUA.device_type,
            device_brand: parsedUA.device_brand,
            device_model: parsedUA.device_model,
            language: body.language || 'id-ID',
            timezone: geo?.timezone || 'Asia/Jakarta',
            country: geo?.country,
            country_code: geo?.country_code,
            region: geo?.region,
            city: geo?.city,
            postal_code: geo?.postal,
            latitude: geo?.latitude,
            longitude: geo?.longitude,
            isp: geo?.isp,
            organization: geo?.org,
            asn: geo?.asn,
            login_method,
            is_current: true,
            is_trusted: false,
            threat_level: (await threatLevel).data || 'low',
          })
          .select()
          .single();

        if (error) throw error;

        await supabase.rpc('log_session_action', {
          p_user_id: user.id,
          p_session_id: session.id,
          p_action: 'login',
          p_ip_address: ip_address,
          p_user_agent: user_agent,
          p_metadata: { login_method },
        });

        return new Response(
          JSON.stringify({ data: session }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
        );
      }

      case 'revoke': {
        const body = await req.json();
        const { session_id } = body;

        if (!session_id) throw new Error('Session ID required');

        const { data: session } = await supabase
          .from('user_sessions')
          .select('*')
          .eq('id', session_id)
          .eq('user_id', user.id)
          .single();

        if (!session) throw new Error('Session not found');
        if (session.is_current) throw new Error('Cannot revoke current session');

        const { error } = await supabase
          .from('user_sessions')
          .update({ revoked_at: new Date().toISOString() })
          .eq('id', session_id);

        if (error) throw error;

        await supabase.rpc('log_session_action', {
          p_user_id: user.id,
          p_session_id: session_id,
          p_action: 'revoke',
          p_ip_address: session.ip_address,
          p_user_agent: session.user_agent,
        });

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'revoke-all': {
        const { error } = await supabase
          .from('user_sessions')
          .update({ revoked_at: new Date().toISOString() })
          .eq('user_id', user.id)
          .eq('is_current', false)
          .is('revoked_at', null);

        if (error) throw error;

        await supabase.rpc('log_session_action', {
          p_user_id: user.id,
          p_session_id: null,
          p_action: 'revoke',
          p_metadata: { action: 'revoke_all_others' },
        });

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'trust': {
        const body = await req.json();
        const { session_id, is_trusted } = body;

        if (!session_id) throw new Error('Session ID required');

        const { data: session } = await supabase
          .from('user_sessions')
          .select('*')
          .eq('id', session_id)
          .eq('user_id', user.id)
          .single();

        if (!session) throw new Error('Session not found');

        const { error } = await supabase
          .from('user_sessions')
          .update({ 
            is_trusted,
            threat_level: is_trusted ? 'low' : session.threat_level,
          })
          .eq('id', session_id);

        if (error) throw error;

        if (is_trusted) {
          const fingerprint = `${session.device_brand}-${session.device_model}-${session.os}`;
          await supabase
            .from('trusted_devices')
            .upsert({
              user_id: user.id,
              device_fingerprint: fingerprint,
              device_name: `${session.device_brand} ${session.device_model}`,
              device_type: session.device_type,
            }, { onConflict: 'user_id,device_fingerprint' });
        }

        await supabase.rpc('log_session_action', {
          p_user_id: user.id,
          p_session_id: session_id,
          p_action: is_trusted ? 'trust' : 'untrust',
          p_ip_address: session.ip_address,
        });

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'update-activity': {
        const body = await req.json();
        const { session_id, requests_count, data_transferred } = body;

        const { error } = await supabase
          .from('user_sessions')
          .update({
            last_active_at: new Date().toISOString(),
            requests_count: requests_count,
            data_transferred: data_transferred,
          })
          .eq('id', session_id)
          .eq('user_id', user.id);

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'logs': {
        const limit = parseInt(searchParams.get('limit') || '50');
        
        const { data: logs, error } = await supabase
          .from('session_logs')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(limit);

        if (error) throw error;

        return new Response(
          JSON.stringify({ data: logs || [] }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});