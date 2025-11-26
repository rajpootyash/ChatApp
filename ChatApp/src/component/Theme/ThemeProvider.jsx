import { createContext, useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";

const ThemeProvider = ({ children }) => {
   
const {theme}=useSelector(state=>state.theme)
debugger
  // Check system preference or local storage on initial load
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = theme
    if (savedTheme === 'dark') return true;
    if (savedTheme === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(isDarkMode ? 'light' : 'dark');
    root.classList.add(isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

 

  return (
    <>
      {children}
      </>
   
  );
};

export default ThemeProvider