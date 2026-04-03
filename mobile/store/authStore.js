import { create } from "zustand";
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  register: async (username, email, password) => {
    set({ isLoading: true });
    try {
      const response = await fetch("http://192.168.43.81:8000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
      throw new Error(data.message || "Registration failed");
      }
      // Store user and token in AsyncStorage
      await AsyncStorage.setItem("user", JSON.stringify(data.user));
      await AsyncStorage.setItem("token", JSON.stringify(data.token));

      set({ user: data.user, token: data.token, isLoading: false });

    } catch (error) {
      // console.error("Registration failed", error);
      set({ isLoading: false });
      throw error;
    }
  
  },

  // login: (user, token) => set({ user, token }),
  // logout: () => set({ user: null, token: null }),
}));
