/**
 * ThemeContext - Manages theme state and provides theme switching functionality
 */

import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const themes = {
  light: {
    name: 'Light',
    bg: 'from-gray-50 via-white to-gray-100',
    nav: 'bg-white',
    card: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-gray-200',
    shadow: 'shadow-lg',
  },
  dark: {
    name: 'Dark',
    bg: 'from-gray-900 via-gray-800 to-gray-900',
    nav: 'bg-gray-900',
    card: 'bg-gray-800',
    text: 'text-gray-100',
    textSecondary: 'text-gray-300',
    border: 'border-gray-700',
    shadow: 'shadow-2xl shadow-black/50',
  },
  blue: {
    name: 'Ocean',
    bg: 'from-blue-50 via-cyan-50 to-blue-100',
    nav: 'bg-gradient-to-r from-blue-600 to-cyan-600',
    card: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-blue-200',
    shadow: 'shadow-xl shadow-blue-200/50',
  },
  purple: {
    name: 'Purple',
    bg: 'from-purple-50 via-pink-50 to-purple-100',
    nav: 'bg-gradient-to-r from-purple-600 to-pink-600',
    card: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-purple-200',
    shadow: 'shadow-xl shadow-purple-200/50',
  },
  green: {
    name: 'Nature',
    bg: 'from-green-50 via-emerald-50 to-teal-50',
    nav: 'bg-gradient-to-r from-green-600 to-emerald-600',
    card: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-green-200',
    shadow: 'shadow-xl shadow-green-200/50',
  },
  sunset: {
    name: 'Sunset',
    bg: 'from-orange-50 via-red-50 to-pink-50',
    nav: 'bg-gradient-to-r from-orange-500 via-red-500 to-pink-500',
    card: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-orange-200',
    shadow: 'shadow-xl shadow-orange-200/50',
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Load theme from localStorage or default to 'light'
    const savedTheme = localStorage.getItem('calendar-theme');
    return savedTheme && themes[savedTheme] ? savedTheme : 'light';
  });

  useEffect(() => {
    // Save theme to localStorage whenever it changes
    localStorage.setItem('calendar-theme', theme);
    
    // Apply dark mode class to document for dark theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const value = {
    theme,
    themeConfig: themes[theme],
    setTheme,
    themes: Object.keys(themes),
    themeNames: themes,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

