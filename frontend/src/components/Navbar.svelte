<script>
  import { Link } from 'svelte-routing';
</script>

<div class="header">
  <nav>
    <Link to='/'>Home</Link>
    <Link to='/login'>Login</Link>
    <Link to='/test'>Test</Link>
    <Link to='/protected'>Protected</Link>
  </nav>
</div>

<style>
  .header {
    margin-top: 1em;
    padding: 0.5em 1em;
    border-bottom: 2px solid var(--border);
  }
</style>