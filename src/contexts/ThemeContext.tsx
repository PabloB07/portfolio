'use client';

import React, { createContext, useContext } from 'react';
import { Theme } from '../types';

interface ThemeContextType {
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // The site ships dark-only. The `dark` class is set on <html>
  // from the server (layout.tsx), so there is no theme switching.
  const theme: Theme = { mode: 'dark' };

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
};