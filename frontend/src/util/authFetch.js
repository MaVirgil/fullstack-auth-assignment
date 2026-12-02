async function login(email, password) {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    return { result, error: null };
  } catch (error) {
    return { result: null, error };
  }
}

async function register(email, password, firstName, lastName) {
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ email, password, firstName, lastName })
    });

    const result = await response.json();
    return { result, error: null };
  } catch (error) {
    return { result: null, error };
  }
}

async function logout() {
  try {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });

    const result = await response.json();
    return { result, error: null };
  } catch (error) {
    return { result: null, error };
  }
}

async function fetchCurrentUser() {
  try {
    const response = await fetch('/api/auth/me', {
      credentials: 'include',
    });

    const result = await response.json();
    return { result, error: null };
  } catch (error) {
    return { result: null, error };
  }
}

export default {
  login,
  register,
  logout,
  fetchCurrentUser,
}
