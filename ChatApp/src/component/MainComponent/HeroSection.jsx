import { NavLink } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="pt-24 pb-16 md:pt-40 md:pb-24 
                        bg-background-light dark:bg-background-dark 
                        text-text-light dark:text-text-dark transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
          <span className="text-primary dark:text-primary-dark block">The Future of Instant Messaging</span>
          is Here.
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto text-text-dark dark:text-gray-300">
          ChatFlow delivers lightning-fast communication with military-grade security and a beautiful, intuitive interface. Connect with anyone, anywhere.
        </p>
        <div className="flex justify-center space-x-4">
          {/* FIX: Ensuring text contrast with text-gray-900 in light mode and dark:text-white in dark mode */}
          <NavLink to="/login" className="px-8 py-3 text-lg font-semibold rounded-full shadow-2xl 
                                       bg-accent-light text-gray-900 dark:bg-accent-dark dark:text-white 
                                       hover:bg-accent-light/90 dark:hover:bg-accent-dark/90 
                                       transition-all duration-300 transform hover:scale-105">
            Start Chatting Now
          </NavLink>
          <NavLink to="/Features" className="px-8 py-3 text-lg font-semibold rounded-full shadow-lg 
                                         bg-white dark:bg-gray-700 text-primary dark:text-gray-200 
                                         border border-gray-300 dark:border-gray-600 
                                         hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
            See Features
          </NavLink>
        </div>
      </div>
    </section>
  );
};
export default HeroSection