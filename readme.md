# Full Stack Auth demo
This project sets up the basics of session-based authentication and authorization on both a backend server and a frontend client.

## Project setup
This repository contains a web server written with Express.js and a frontend client written with Svelte, that are run concurrently with the npm scripts defined in the root-level ``package.json``-file (using the [concurrently](https://www.npmjs.com/package/concurrently) package).

The following run commands can be used from the project root:

- ``npm start``: builds the client into the ``dist`` folder which is then served statically by the Express backend, this is the script that should be used when deploying the system

- ``npm run dev``: runs the client on a Vite server with hot-reloading, proxies backend-calls to ``/api/*`` to whatever port the backend listens on (to simulate the two running on the same origin). Backend runs with ``--watch`` flag enabled and automatically relaunches on code-changes.

- ``npm run dev:build``: builds the frontend with the ``--watch`` flag enabled and serves it statically on the express backend - changes made to the frontend code automatically trigger a rebuild. Backend runs with ``--watch`` flag enabled and automatically relaunches on code-changes.

### Dependencies
Dependencies for client and server respectively are defined in the local ``package.json`` files found in ``/frontend`` and ``/backend``. This makes it easier to discern which dependencies are used for which part of the system, and also makes it possible to install and run the two apps independently without having to install unecessary dependencies.

When running the whole system, using ``npm install`` at the root level installs every dependency and puts them in a shared ``node_modules`` folder at the project root.

## Auth

### Backend
The backend uses in-memory session-based authentication to manage user sessions. An active session stores the user's id, which can be used for authorization and lookups in the SQLite database. User passwords are hashed and salted with bcrypt.

### Frontend
On the frontend auth is handled by [``authStore.js``](/frontend/src/stores/authStore.js), which handles synchronizing the user's state with the backend. subscribing to the store grants access to the ``auth`` object which contains the ``user`` object with data about the currently logged in user (is ``null`` if no user is logged in), and a boolean ``loading`` that tells the consumer whether the session state is currently being verified on the backend (authorization decisions should not be made while this value is ``true``). The ``auth`` object also has the functions ``login()``, ``logout()`` and ``init()`` (called onMount in ``App.svelte`` to verify session cookie on the backend).

Seperate ``loading`` and ``user`` values can be derived from the auth store and used like so:
```svelte
<script>
  import { auth } from "../../stores/authStore.js";

  const user = $derived($auth.user);
  const authLoading = $derived($auth.loading);
</script>

{#if authLoading}
  <h2>loading...</h2>
{:else if user}
  <h2>Hello {user.firstName}!</h2>
{:else}
  <h2>Hello stranger</h2>
{/if}
```

### Protected routes
Routes that are only meant to be visited by users with an active session can be defined using the [``ProtectedRoute``](/frontend/src/components/ProtectedRoute.svelte) component. The component wraps a [svelte-routing](https://www.npmjs.com/package/svelte-routing) ``Route`` component and takes two props along with ``children``:
```svelte
<ProtectedRoute path="/" redirectTo="/login">
  <UserPage />
</ProtectedRoute>
```
- ``path``: the path that the route should match on
- ``redirectTo``: The path that should be redirected to if the user is not authorized

There are currently no user roles in the system (e.g. 'admin', 'free', 'paid'), but if added, the ``ProtectedRoute`` component could easily be modified to take an ``allowedRoles`` prop as well, and check that against an ``auth.user.role`` value.

## Notifications
When a new user succesfully signs up, an email confirmation is sent from the backend in [``resend.js``](./backend/lib/resend.js) to their email using [Resend](https://resend.com). At the moment this email does not require any action from the user to finalize the registration, although this would be very natural feature were this a bigger project.

The frontend uses [Svelte Sonner](https://svelte-sonner.vercel.app/) to send toast notifications to the user in order to provide live feedback to their actions. These notifications can be spawned very easily with ``toast.success('hello!')``, but can also provide more granular feedback on pending actions as seen in the handler function in [``LoginPage.svelte``](./frontend/src/pages/loginPage/LoginPage.svelte):

```JS
  async function handleLoginFormSubmit(formData) {
    loginLoading = true;
    const emailInput = formData.get('email');
    const passwordInput = formData.get('password');
    
    // create toast notification with loading animation
    const toastId = toast.loading('Loggin in...');

    const error = await auth.login(emailInput, passwordInput);

    if (error) {
      // pass an id to change existing toast instead of spawning a new one
      toast.error('Couldn\'t log in', { id: toastId });
      authErrors = error;
      loginLoading = false;
      return;
    }

    // toasts dynamically respond to the state of the user's request
    toast.success('Logged in', { id: toastId });
    loginLoading = false;
    navigate('/');
  }
```

