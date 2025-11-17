import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState('user'); // 'user' or 'organizer'
  const [isLoading, setIsLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);

  // Check if user is logged in on app load
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const savedUser = await AsyncStorage.getItem('user');
        const savedMode = await AsyncStorage.getItem('mode');
        
        if (savedUser) {
          setUser(JSON.parse(savedUser));
          setIsSignedIn(true);
        }
        if (savedMode) {
          setMode(savedMode);
        }
      } catch (error) {
        console.log('Error loading auth state:', error);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const authContext = {
    signIn: async (credentials) => {
      try {
        // TODO: Call actual login API
        const mockUser = {
          id: '1',
          username: credentials.email,
          email: credentials.email,
          avatar: null,
          bio: '',
          followers: 0,
          following: 0,
        };
        
        setUser(mockUser);
        setIsSignedIn(true);
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        return mockUser;
      } catch (error) {
        console.log('Sign in error:', error);
        throw error;
      }
    },

    signUp: async (credentials) => {
      try {
        // TODO: Call actual signup API
        const mockUser = {
          id: '1',
          username: credentials.username,
          email: credentials.email,
          avatar: null,
          bio: '',
          followers: 0,
          following: 0,
        };
        
        setUser(mockUser);
        setIsSignedIn(true);
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        return mockUser;
      } catch (error) {
        console.log('Sign up error:', error);
        throw error;
      }
    },

    signOut: async () => {
      try {
        setUser(null);
        setIsSignedIn(false);
        setMode('user');
        await AsyncStorage.removeItem('user');
        await AsyncStorage.removeItem('mode');
      } catch (error) {
        console.log('Sign out error:', error);
      }
    },

    switchMode: async (newMode) => {
      try {
        setMode(newMode);
        await AsyncStorage.setItem('mode', newMode);
      } catch (error) {
        console.log('Error switching mode:', error);
      }
    },

    updateUser: async (updatedData) => {
      try {
        const updatedUser = { ...user, ...updatedData };
        setUser(updatedUser);
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        return updatedUser;
      } catch (error) {
        console.log('Error updating user:', error);
        throw error;
      }
    },

    user,
    mode,
    isLoading,
    isSignedIn,
  };

  return (
    <AuthContext.Provider value={authContext}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
