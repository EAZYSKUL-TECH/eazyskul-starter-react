/*
============================================================
 lib/theme-context.jsx — Theme Provider & Hook (YOU BUILD THIS)
============================================================

 TODO: Create a React context for dark/light theme management.

 This module should provide:
 1. A ThemeContext with theme state and toggle function
 2. A ThemeProvider component that wraps the app
 3. A useTheme() hook for consuming the context
 4. localStorage persistence for the user's preference
 5. Proper dark mode class toggling on <html> element

 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

// TODO: Import createContext, useContext, useState, useEffect from react
// import { createContext, useContext, useState, useEffect } from "react";

// TODO: Create ThemeContext
// const ThemeContext = createContext(undefined);

// TODO: Create ThemeProvider component
// It should:
// 1. Check localStorage for saved theme preference
// 2. Check system preference (prefers-color-scheme) as fallback
// 3. Toggle 'dark' class on <html> element
// 4. Save preference to localStorage when changed
// 5. Provide { theme, toggleTheme } to children

// TODO: Create useTheme() hook
// It should:
// 1. Call useContext(ThemeContext)
// 2. Throw an error if used outside ThemeProvider

// TODO: Export ThemeProvider and useTheme
