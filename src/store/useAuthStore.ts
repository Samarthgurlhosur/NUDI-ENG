import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  currentUser: string | null;
  users: Record<string, string>; // Maps username to password (for simple mock auth)
  
  // Actions
  login: (username: string, password?: string) => boolean;
  register: (username: string, password?: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      users: {}, // e.g. { "samarth": "password123" }
      
      login: (username, password) => {
        const { users } = get();
        // Case-insensitive login for simplicity
        const normalizedUsername = username.toLowerCase().trim();
        
        if (users[normalizedUsername] && users[normalizedUsername] === password) {
          set({ currentUser: normalizedUsername });
          return true;
        }
        return false;
      },
      
      register: (username, password) => {
        const { users } = get();
        const normalizedUsername = username.toLowerCase().trim();
        
        if (users[normalizedUsername]) {
          return false; // User already exists
        }
        
        set({ 
          users: { ...users, [normalizedUsername]: password || '' },
          currentUser: normalizedUsername 
        });
        return true;
      },
      
      logout: () => set({ currentUser: null }),
    }),
    {
      name: 'nudi-english-auth',
    }
  )
);
