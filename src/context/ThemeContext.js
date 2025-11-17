import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
};

export const ACCENT_COLORS = {
  OLIVE: '#30382f',
  PURPLE: '#a02aee',
  CORAL: '#e87a64',
  BURGUNDY: '#552834',
};

export const lightTheme = {
  dark: false,
  colors: {
    primary: '#f5f5f5',
    secondary: '#ffffff',
    text: '#131324',
    textSecondary: '#666666',
    border: '#e0e0e0',
  },
};

export const darkTheme = {
  dark: true,
  colors: {
    primary: '#131324',
    secondary: '#1e1e36',
    text: '#ffffff',
    textSecondary: '#a0a0a0',
    border: '#2a2a3e',
  },
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(THEMES.DARK);
  const [accentColor, setAccentColor] = useState(ACCENT_COLORS.PURPLE);
  const [isLoading, setIsLoading] = useState(true);

  // Load preferences on mount
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('theme');
        const savedAccent = await AsyncStorage.getItem('accentColor');
        
        if (savedTheme) setTheme(savedTheme);
        if (savedAccent) setAccentColor(savedAccent);
      } catch (error) {
        console.log('Error loading theme preferences:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPreferences();
  }, []);

  const toggleTheme = async () => {
    try {
      const newTheme = theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
      setTheme(newTheme);
      await AsyncStorage.setItem('theme', newTheme);
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  };

  const updateAccentColor = async (color) => {
    try {
      setAccentColor(color);
      await AsyncStorage.setItem('accentColor', color);
    } catch (error) {
      console.log('Error saving accent color:', error);
    }
  };

  const currentTheme = theme === THEMES.DARK ? darkTheme : lightTheme;

  const value = {
    theme,
    accentColor,
    toggleTheme,
    updateAccentColor,
    colors: {
      ...currentTheme.colors,
      accent: accentColor,
    },
    isDark: theme === THEMES.DARK,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
