<script>
  import Navbar from "../../components/Navbar.svelte";
  import { auth } from "../../stores/authStore.js";

  async function handleLogout() {
    await auth.logout();
  }

  async function handleResetPassword() {
    console.log('Resetting password');
  }
</script>

<h1>Welcome {$auth.user.firstName}</h1>
<h2>Options:</h2>
<button onclick={handleLogout}>Log Out</button>
<button onclick={handleResetPassword}>Reset password</button>