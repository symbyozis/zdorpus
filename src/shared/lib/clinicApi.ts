import { path } from '@/data/site';

export function apiUrl(route: string) {
  const base = import.meta.env.PUBLIC_CLINIC_API_URL;
  return base ? base.replace(/\/$/, '') + '/' + route : path('api/' + route + '/');
}

export async function sendRequest(text: string) {
  const response = await fetch(apiUrl('contact'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (response.status !== 204) throw new Error('Request was not delivered');
}
