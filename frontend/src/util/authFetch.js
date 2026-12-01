async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });

  const result = await response.json();
  return result;
}

async function register(email, password, firstName, lastName) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify({ email, password, firstName, lastName })
  });

  const result = await response.json();
  return result;
}

async function logout() {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });

  const result = await response.json();
  return result;
}

async function fetchCurrentUser() {
  const response = await fetch('/api/auth/me', {
    credentials: 'include',
  });

  const result = await response.json();
  return result;
}

export default {
  login,
  register,
  logout,
  fetchCurrentUser,
}