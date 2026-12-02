<script>
  import { onMount } from 'svelte';
  import { Toaster } from 'svelte-sonner';
  import { Router, Route } from 'svelte-routing';
  import { auth } from './stores/authStore.js';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import LoginPage from './pages/loginPage/LoginPage.svelte';
  import UserPage from './pages/userPage/UserPage.svelte';
  import RegisterPage from './pages/registerPage/RegisterPage.svelte';
  import NotFound from './pages/NotFound/NotFound.svelte';

  onMount(() => {
    auth.init();
  });

  const url = '';
</script>

<Toaster position="top-right" theme="dark" closeButton richColors />

<Router {url}>
  <ProtectedRoute path="/" redirectTo="/login">
    <UserPage />
  </ProtectedRoute>

  <Route path="/login">
    <LoginPage />
  </Route>

  <Route path="/register">
    <RegisterPage />
  </Route>

  <ProtectedRoute path="/protected" redirectTo="/login">
    <h1>Welcome to a protected route!</h1>
  </ProtectedRoute>

  <Route>
    <NotFound />
  </Route>
</Router>
