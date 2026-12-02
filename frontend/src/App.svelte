<script>
  import { onMount } from 'svelte';
  import { Toaster } from 'svelte-sonner';
  import { Router, Route } from 'svelte-routing';
  import { auth } from './stores/authStore.js';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import LoginPage from './pages/loginPage/LoginPage.svelte';
  import HealthCheckPage from './pages/healthCheck/HealthCheckPage.svelte';
  import UserPage from './pages/userPage/UserPage.svelte';
  import RegisterPage from './pages/registerPage/RegisterPage.svelte';

  onMount(() => {
    auth.init();
  });

  const url = "";
</script>

<Toaster position='top-right' theme='dark' closeButton richColors/>
<Router {url}>
  <ProtectedRoute path="/" redirectTo="/login">
    <UserPage />
  </ProtectedRoute>

  <Route path='/login'>
    <LoginPage />
  </Route>

  <Route path='/register'>
    <RegisterPage />
  </Route>

  <Route path='/test'>
    <HealthCheckPage />
  </Route>

  <ProtectedRoute path='/protected' redirectTo='/login'>
    <h2>Protected route!</h2>
  </ProtectedRoute>
</Router>
