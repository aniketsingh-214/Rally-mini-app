import axios from 'axios';

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export const api = axios.create({ baseURL: BASE + '/api' });

export async function fetchEvents(sport) {
  const res = await api.get('/events', { params: sport ? { sport } : {} });
  return res.data;
}

export async function fetchEvent(id) {
  const res = await api.get(`/events/${id}`);
  return res.data;
}

export async function bookEvent(payload) {
  const res = await api.post('/book', payload);
  return res.data;
}
