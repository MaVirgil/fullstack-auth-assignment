<script>
  import Navbar from "../../components/Navbar.svelte";
  import { auth } from "../../stores/authStore.js";

  let health = $state('not fetched...');

  async function handleCheckHealth() {
    const response = await fetch('/api/health');
    const result = await response.json();

    console.log(result);

    health = result.data;
  }

  async function handleLogout() {
    await auth.logout();
  }
</script>

<Navbar />
<button onclick={handleCheckHealth}>Check health</button>
<h2>Server health: {health}</h2>
{#if $auth.user && !$auth.loading}
  <h2>Hello {$auth.user.firstName}!</h2>
  <button onclick={handleLogout}>Log Out</button>
{/if}