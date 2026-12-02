<script>
  import { toast } from 'svelte-sonner';
  import { auth } from "../../stores/authStore.js";

  let serverResponse = $state(undefined);
  let serverHealthLoading = $state(false);

  async function handleLogout() {
    const toastId = toast.loading('Loggin you out...');
    const error = await auth.logout();

    if (error) {
      toast.error('Couldn\'t log out, please try again', { id: toastId });
      return;
    }
    
    toast.success('Logged out!', { id: toastId });
  }

  async function handleCheckServerHealth() {
    if (serverHealthLoading) {
      return;
    }

    serverHealthLoading = true;
    const toastId = toast.loading('Fetching...');

    const response = await fetch('/api/health');
    const result = await response.json();

    toast.success('Server health OK', { id: toastId, duration: 1500 });
    serverHealthLoading = false;
    serverResponse = result.data;
  }
</script>

<h1>Welcome {$auth.user.firstName}</h1>
<h2>Options:</h2>
<div class="options-container">
  <button onclick={handleLogout}>Log Out</button>
  <button onclick={handleCheckServerHealth}>Check server health</button>
</div>

<style>
    .options-container {
    width: 270px;
    margin-inline: auto;
    display: flex;
    flex-direction: column;
    gap: 0.5em;
  }
</style>