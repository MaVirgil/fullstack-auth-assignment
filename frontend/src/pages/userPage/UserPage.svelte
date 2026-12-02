<script>
  import Navbar from "../../components/Navbar.svelte";
  import { toast } from 'svelte-sonner';
  import { auth } from "../../stores/authStore.js";

  async function handleLogout() {
    const toastId = toast.loading('Loggin you out...');
    await auth.logout();
    toast.success('Logged out!', { id: toastId });
  }

  async function handleResetPassword() {
    console.log('Resetting password');
  }
</script>

<h1>Welcome {$auth.user.firstName}</h1>
<h2>Options:</h2>
<button onclick={handleLogout}>Log Out</button>
<button onclick={handleResetPassword}>Reset password</button>