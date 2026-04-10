// Simple storage API using browser's localStorage
// Data persists in the browser across sessions

export const storage = {
  get: async (key: string): Promise<{ value: string } | null> => {
    try {
      const value = localStorage.getItem(key);
      return value ? { value } : null;
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  },

  set: async (key: string, value: string): Promise<void> => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Error writing to storage:', error);
      throw error;
    }
  },

  remove: async (key: string): Promise<void> => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from storage:', error);
      throw error;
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
