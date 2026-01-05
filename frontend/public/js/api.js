const API_BASE = 'http://localhost:3000';

function getToken() {
  return localStorage.getItem('token');
}

async function apiFetch(url, options = {}) {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };

  const res = await fetch(API_BASE + url, {
    ...options,
    headers
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Error');

  return data;
}
