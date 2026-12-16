import 'dotenv/config';

const baseUrl = (process.env.FRONTEND_URL ?? 'http://localhost:5500').replace(/\/$/, '');

export const FRONTEND_URL = baseUrl;

export function frontendUrl(path) {
  return `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
