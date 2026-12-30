export function requestBaseUrl(request: Request): string {
  const explicit = process.env.APP_BASE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, '');
  }

  const headers = request.headers;
  const forwardedProto = headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const forwardedHost = headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const host = forwardedHost || headers.get('host')?.trim();
  const proto = forwardedProto || (host?.includes('localhost') || host?.startsWith('127.') ? 'http' : 'https');

  if (!host) {
    return 'http://127.0.0.1:43123';
  }
  return `${proto}://${host}`;
}
