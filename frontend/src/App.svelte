<script>
  import { onMount } from 'svelte';
  import { Router, Route } from 'svelte-routing';
  import { auth } from './stores/authStore.js';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import LoginPage from './pages/loginPage/LoginPage.svelte';
  import HealthCheckPage from './pages/healthCheck/HealthCheckPage.svelte';
  import FrontPage from './pages/frontPage/FrontPage.svelte';
  import RegisterPage from './pages/registerPage/RegisterPage.svelte';

  onMount(() => {
    auth.init();
  });

  const url = "";
</script>

<Router {url}>
  <ProtectedRoute path="/" redirectTo="/login">
    <FrontPage />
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
