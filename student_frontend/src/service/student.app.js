const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function get_students() {
  const response = await fetch(`${API_BASE_URL}/students`);
  return handleResponse(response);
}

export async function add_student(studentData) {
  const body = new FormData();
  body.append('name', studentData.name);
  body.append('course', studentData.course);
  body.append('year', studentData.year);
  if (studentData.profileImage) body.append('profileImage', studentData.profileImage);

  const response = await fetch(`${API_BASE_URL}/students`, {
    method: 'POST',
    body,
  });
  return handleResponse(response);
}

export async function patch_student(id, studentData) {
  const hasImage = Boolean(studentData.profileImage);
  let body;
  const headers = {};

  if (hasImage) {
    body = new FormData();
    if (studentData.name !== '') body.append('name', studentData.name);
    if (studentData.course !== '') body.append('course', studentData.course);
    if (studentData.year !== '') body.append('year', studentData.year);
    body.append('profileImage', studentData.profileImage);
  } else {
    body = {};
    if (studentData.name !== '') body.name = studentData.name;
    if (studentData.course !== '') body.course = studentData.course;
    if (studentData.year !== '') body.year = Number(studentData.year);
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}/students/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers,
    body,
  });
  return handleResponse(response);
}
