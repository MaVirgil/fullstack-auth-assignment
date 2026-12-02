<script>
  import { Link, navigate } from 'svelte-routing';
  import LoginForm from './components/LoginForm.svelte';
  import { auth } from '../../stores/authStore.js';
  import { toast } from 'svelte-sonner'

  let loginLoading = $state(false);
  let authErrors = $state([]);

  async function handleLoginFormSubmit(formData) {
    loginLoading = true;
    const emailInput = formData.get('email');
    const passwordInput = formData.get('password');
    
    const toastId = toast.loading('Loggin in...');

    const { result, error } = await auth.login(emailInput, passwordInput);

    if (error) {
      console.log('Error when logging in:', error);
      toast.error('Something went wrong, please try again later', { id: toastId });
      loginLoading = false;
      return;
    }

    if (result.error) {
      toast.error('Couldn\'t log in', { id: toastId });
      authErrors = result.error;
      loginLoading = false;
      return;
    }

    toast.success('Logged in', { id: toastId });
    loginLoading = false;
    navigate('/');
  }
</script>

<h1>Log in</h1>
<div class="login-form-container">
  <LoginForm onSubmit={handleLoginFormSubmit} disabled={loginLoading} errors={authErrors}/>
</div>
<div class="link-container">
  <p>No user? <Link to='/register'>Register here</Link></p>
</div>
<div class="link-container">
  <p>Try accessing the protected route on <Link to='/protected'>/protected</Link> without a user!</p>
</div>

<style>
  .login-form-container {
    width: 270px;
    margin-inline: auto;
    display: flex;
    flex-direction: column;
  }
  .link-container {
    margin-top: 1em;
  }
</style>
