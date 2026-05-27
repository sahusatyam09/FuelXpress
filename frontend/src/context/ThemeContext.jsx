import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext({ isDark: false, toggleTheme: () => {} });

export function ThemeProvider({ children }) {
    const [isDark, setIsDark] = useState(() => {
        // Default: light mode. Only go dark if user previously chose dark.
        try {
            return localStorage.getItem('fx-theme') === 'dark';
        } catch {
            return false;
        }
    });

    useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark');
            localStorage.setItem('fx-theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('fx-theme', 'light');
        }
    }, [isDark]);

    const toggleTheme = () => setIsDark(d => !d);

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}

export default ThemeContext;
