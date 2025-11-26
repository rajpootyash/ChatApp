import { useState } from "react";
import { Menu, X,Send } from 'lucide-react';
import ThemeToggle from "../Theme/ThemeToggle";
import {NavLink} from 'react-router-dom'
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
   <>
    <header className="fixed top-0 left-0 w-full z-10 
                       bg-background-light dark:bg-background-dark/90 backdrop-blur-sm 
                       shadow-lg text-text-light dark:text-text-dark transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 font-bold text-xl text-primary dark:text-primary-dark">
            <Send className="w-6 h-6 transform rotate-45" />
            <span>ChatFlow</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {['Home','Features', 'Pricing',  'Contact'].map((item) => (
              <NavLink key={item} to={`${item.toLowerCase()}`} 
                 className="text-text-light dark:text-text-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors">
                {item}
              </NavLink>
            ))}
            <ThemeToggle />
            {/* FIX: Ensuring text contrast with text-gray-900 in light mode and dark:text-white in dark mode */}
            <a href="#signup" style={{color:"#000"}} className="ml-4 px-4 py-2 rounded-full 
                                         bg-accent-light text-gray-900 dark:bg-accent-dark dark:text-white 
                                         font-medium shadow-lg hover:bg-accent-light/90 dark:hover:bg-accent-dark/90 
                                         transition-all duration-300 transform hover:scale-105">
              Start Free Trial
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
          {['Features', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}
               onClick={() => setIsOpen(false)}
               className="block w-full text-center py-2 rounded-md text-base font-medium 
                          hover:bg-gray-100 dark:hover:bg-gray-700 text-text-light dark:text-text-dark">
              {item}
            </a>
          ))}
          {/* FIX: Ensuring text contrast with text-gray-900 in light mode and dark:text-white in dark mode */}
          <a href="#signup"
             onClick={() => setIsOpen(false)}
             className="block w-3/4 text-center mt-4 px-4 py-2 rounded-full 
                        bg-accent-light text-gray-900 dark:bg-accent-dark dark:text-white 
                        font-medium shadow-lg hover:bg-accent-light/90 dark:hover:bg-accent-dark/90 
                        transition-colors">
            Start Free Trial
          </a>
        </div>
      </div>
    </header>
      <br></br>
       <br></br>
         <br></br>
 
    </>
  );
};
export default Header