<script>
  import { Link, navigate } from "svelte-routing";
  import authFetch from "../../util/authFetch.js";
  import RegisterForm from "./components/RegisterForm.svelte";
  import { toast } from 'svelte-sonner';

  let registerErrors = $state(undefined);
  let registerLoading = $state(false);

  async function handleRegisterFormSubmit(formData) {
    registerLoading = true;
    const toastId = toast.loading('Registering...');

    const email = formData.get('email').trim();
    const firstName = formData.get('firstName').trim();
    const lastName = formData.get('lastName').trim();
    const password = formData.get('password').trim();
    const passwordRepeated = formData.get('passwordRepeated').trim();

    const validationErrors = validateInput(
      email, firstName, lastName, password, passwordRepeated
    );

    if (validationErrors) {
      registerLoading = false;
      toast.error('Could not register', { id: toastId });
      registerErrors = validationErrors;
      return;
    }

    const {result, error } = await authFetch.register(email, password, firstName, lastName);

    if (error) {
      registerLoading = false;
      toast.error('Something went wrong, please try again later', { id: toastId });
      return;
    }
    
    if (result.error) {
      registerLoading = false;
      toast.error('Could not register', { id: toastId });
      registerErrors = result.error;
      return;
    }

    registerLoading = false;
    toast.success('User registered!', { id: toastId });
    navigate('/login');
  }

  function validateInput(
    email, firstName, lastName, password, passwordRepeated
  ) {

    const validationErrors = [];
    // the majority of validation happens server-side
    if (password != passwordRepeated) {
      validationErrors.push({
        error: 'passwords_dont_match',
        description: 'Passwords must match',
      });
    }

    return validationErrors.length > 0 ? validationErrors : null;
  }
</script>

<h1>Register</h1>
<div class="register-form-container">
  <RegisterForm
    onSubmit={handleRegisterFormSubmit}
    errors={registerErrors}
    disabled={registerLoading}
  />

</div>
<div class="back-container">
  <Link to='/login'>Back to Login</Link>
</div>

<style>
  .register-form-container {
    width: 270px;
    margin-inline: auto;
    display: flex;
    flex-direction: column;
  }
  .back-container {
    margin-top: 1em;
  }
</style>
