const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="p-6 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 
                  bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
    <div className="p-3 inline-flex rounded-full bg-primary/10 dark:bg-primary-dark/20 text-primary dark:text-primary-dark mb-4">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-2 text-text-light dark:text-white">{title}</h3>
    <p className="text-text-dark dark:text-gray-400">{description}</p>
  </div>
);
export default FeatureCard