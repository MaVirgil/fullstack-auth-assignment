<script>
  import { Link, navigate } from 'svelte-routing';
  import Navbar from '../../components/Navbar.svelte';
  import LoginForm from './components/LoginForm.svelte';
  import { auth } from '../../stores/authStore.js';

  let loginLoading = $state(false);
  let authErrors = $state([]);

  async function handleLoginFormSubmit(formData) {
    loginLoading = true;
    const emailInput = formData.get('email');
    const passwordInput = formData.get('password');
    
    const error = await auth.login(emailInput, passwordInput);

    if (error) {
      authErrors = error;
      loginLoading = false;
      return;
    }

    loginLoading = false;
    navigate('/');
  }
</script>

<Navbar />
<h1>Log in</h1>
<div class="login-form-container">
  <LoginForm onSubmit={handleLoginFormSubmit} disabled={loginLoading} errors={authErrors}/>
</div>
<div class="signup-cta">
  <p>No user? <Link to='/register'>Register here</Link></p>
</div>

<style>
  .login-form-container {
    width: 270px;
    margin-inline: auto;
    display: flex;
    flex-direction: column;
  }
  .signup-cta {
    margin-top: 1em;
  }
</style>
