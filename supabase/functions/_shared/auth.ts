export function getIpHash(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  const realIp = req.headers.get('x-real-ip');
  
  const ip = forwarded
    ? forwarded.split(',')[0].trim()
    : realIp
    ? realIp.trim()
    : '127.0.0.1';
  
  const salt = process.env.IP_HASH_SALT || 'riznet_enterprise_salt_2026';
  
  let hash = 0;
  const str = ip + salt;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  return Math.abs(hash).toString(36);
}