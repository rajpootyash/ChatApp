import { Sun, Moon} from 'lucide-react';
import { createContext, useContext } from 'react';
import { useSelector } from 'react-redux';
const ThemeToggle = () => {
    debugger
 

 const { isDarkMode, toggleTheme } =  useSelector(state=>state.theme)


  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="p-2 rounded-full transition-all duration-300
                 bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark
                 hover:bg-gray-200 dark:hover:bg-gray-700 shadow-md"
    >
      {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-indigo-600" />}
    </button>
  );
};

export default ThemeToggle