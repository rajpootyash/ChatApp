import { NavLink } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-20 bg-primary dark:bg-primary-dark text-white transition-colors duration-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{color:'#000'}} >
          Ready to Connect Smarter?
        </h2>
        <p className="text-lg opacity-90 mb-8" style={{color:'#000'}} >
          Join thousands of happy users who rely on ChatFlow every day. Sign up now and start your free 14-day trial.
        </p>
        <NavLink to="/signup" style={{color:'#000'}} className="px-10 py-4 text-xl font-bold rounded-full shadow-2xl 
                                     bg-accent-light dark:bg-accent-dark  
                                     hover:bg-accent-light/90 dark:hover:bg-accent-dark/90 
                                     transition-all duration-300 transform hover:scale-105">
          Try ChatFlow FREE
        </NavLink>
      </div>
    </section>
  );
};
export default CTASection