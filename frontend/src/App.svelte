<script>
  import { onMount } from 'svelte';
  import { Router, Route } from 'svelte-routing';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import LoginPage from './pages/loginPage/LoginPage.svelte';
  import HealthCheckPage from './pages/healthCheck/HealthCheckPage.svelte';
  import { auth } from './stores/authStore.js';
  import FrontPage from './pages/frontPage/FrontPage.svelte';
  import Redirect from './components/Redirect.svelte';

  onMount(() => {
    auth.init();
  });
</script>

<Router>
  <Route path="/">
    <FrontPage />
  </Route>

  <Route path="/login">
    <LoginPage />
  </Route>

  <Route path="/test">
    <HealthCheckPage />
  </Route>

  <ProtectedRoute path="/protected" redirectTo="/login">
    <h2>Protected route!</h2>
  </ProtectedRoute>
</Router>
