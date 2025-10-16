import { mockUsers } from '../data/mockUsers';
import { simulateApiCall } from './api';

const TOKEN_KEY = 'ticktock_auth_token';
const USER_KEY = 'ticktock_user';

export const authService = {
  login: async (email, password) => {
    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      const token = `mock_token_${Date.now()}`;
      const userData = { id: user.id, email: user.email, name: user.name };
      
      return simulateApiCall({
        success: true,
        token,
        user: userData
      });
    } else {
      return simulateApiCall(null, true);
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  saveAuthData: (token, user) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  getToken: () => {
    return localStorage.getItem(TOKEN_KEY);
  },

  getUser: () => {
    const userData = localStorage.getItem(USER_KEY);
    return userData ? JSON.parse(userData) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem(TOKEN_KEY);
  }
};
