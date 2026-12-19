const API = 'http://localhost:5000';

export async function fetchData(url) {
  const token = localStorage.getItem('token');
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${url}`, { headers, credentials: 'include' });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export async function postData(url, data) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${url}`, {
    method: 'POST',
    headers,
    credentials: 'include',
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export async function putData(url, data) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${url}`, {
    method: 'PUT',
    headers,
    credentials: 'include',
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export async function deleteData(url) {
  const token = localStorage.getItem('token');
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${url}`, {
    method: 'DELETE',
    headers,
    credentials: 'include'
  });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}