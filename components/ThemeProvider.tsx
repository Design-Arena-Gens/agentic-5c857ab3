"use client";
import { createContext, useEffect, useState } from 'react';

export const ThemeContext = createContext<{ theme: 'light'|'dark'; setTheme: (t:'light'|'dark')=>void }>({ theme: 'dark', setTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light'|'dark'>(() => (typeof window !== 'undefined' && localStorage.getItem('theme') === 'light') ? 'light' : 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
