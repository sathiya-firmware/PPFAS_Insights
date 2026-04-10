// Simple storage API using browser's localStorage
// Data persists in the browser across sessions

const API_URL = 'http://localhost:3001/api/storage';

export const storage = {
  get: async (key: string): Promise<{ value: string } | null> => {
    let backendValue: string | null = null;
    let backendReachable = false;

    try {
      const response = await fetch(`${API_URL}/${encodeURIComponent(key)}`);
      backendReachable = true;
      if (response.ok) {
        const data = await response.json();
        if (data && data.value) {
          backendValue = data.value;
        }
      } else if (response.status !== 404) {
        console.warn('Backend storage request failed with status:', response.status);
      }
    } catch (error) {
      console.warn('Backend storage not available, falling back to localStorage:', error);
    }

    // If backend had the data, return it and also cache in localStorage
    if (backendValue) {
      try {
        localStorage.setItem(key, backendValue);
      } catch (_) { /* ignore localStorage errors */ }
      return { value: backendValue };
    }

    // Fallback to localStorage
    try {
      const value = localStorage.getItem(key);
      if (value) {
        // Auto-sync: push localStorage data to backend so it becomes permanent
        if (backendReachable) {
          try {
            await fetch(`${API_URL}/${encodeURIComponent(key)}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ value }),
            });
            console.log(`✅ Synced "${key}" from localStorage to backend storage`);
          } catch (syncError) {
            console.warn(`Could not sync "${key}" to backend:`, syncError);
          }
        }
        return { value };
      }
      return null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },

  set: async (key: string, value: string): Promise<void> => {
    let backendSuccess = false;
    try {
      const response = await fetch(`${API_URL}/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ value }),
      });
      if (response.ok) {
        backendSuccess = true;
      }
    } catch (error) {
      console.warn('Backend storage not available for saving:', error);
    }
    
    // Always save to localStorage as fallback/cache
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      if (!backendSuccess) throw error;
    }
  },

  remove: async (key: string): Promise<void> => {
    try {
      await fetch(`${API_URL}/${encodeURIComponent(key)}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.warn('Backend storage not available for removal:', error);
    }
    
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }
};

// Make it available globally for convenience
declare global {
  interface Window {
    storage: typeof storage;
  }
}

if (typeof window !== 'undefined') {
  window.storage = storage;
}
