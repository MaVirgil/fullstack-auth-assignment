import { writable } from 'svelte/store';
import authFetch from '../util/authFetch.js';

function authStore() {
  const { subscribe, set, update } = writable({ loading: true, user: null });

  return {
    subscribe,
    init: async () => {
      const result = await authFetch.fetchCurrentUser();

      if (result.error) {
        set({ loading: false, user: null });
        return result.error;
      }

      const user = result.data.user;
      set({ loading: false, user });
    },
    login: async (email, password) => {
      const result = await authFetch.login(email, password);

      if (result.error) {
        return result.error;
      }

      const user = result.data.user;
      set({ loading: false, user });

      return null;
    },
    logout: async () => {
      const result = await authFetch.logout();

      set({ loading: false, user: null });
    },
  };
}

export const auth = authStore();
