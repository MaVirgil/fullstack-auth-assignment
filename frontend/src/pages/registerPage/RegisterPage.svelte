<script>
  import { navigate } from "svelte-routing";
  import authFetch from "../../util/authFetch.js";
  import RegisterForm from "./components/RegisterForm.svelte";

  let registerErrors = $state(undefined);

  async function handleRegisterFormSubmit(formData) {
    const email = formData.get('email').trim();
    const firstName = formData.get('firstName').trim();
    const lastName = formData.get('lastName').trim();
    const password = formData.get('password').trim();
    const passwordRepeated = formData.get('passwordRepeated').trim();

    console.log(`${email}, ${firstName}, ${lastName}, ${password}, ${passwordRepeated}`);

    const error = validateInput(
      email, firstName, lastName, password, passwordRepeated
    );

    if (error) {
      registerErrors = error;
      return;
    }

    const result = await authFetch.register(email, password, firstName, lastName);

    if (result.error) {
      registerErrors = result.error;
      return;
    }

    console.log('registered:', result);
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
  <RegisterForm onSubmit={handleRegisterFormSubmit} errors={registerErrors}/>
</div>

<style>
  .register-form-container {
    width: 270px;
    margin-inline: auto;
    display: flex;
    flex-direction: column;
  }
</style>
