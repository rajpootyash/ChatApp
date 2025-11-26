import { Lock, Users, Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background-dark dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 
                       text-text-dark dark:text-gray-400 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: App Info */}
          <div>
            <h4 className="font-semibold text-text-light dark:text-white mb-3">ChatFlow</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">About Us</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">Careers</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">Press</a></li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div>
            <h4 className="font-semibold text-text-light dark:text-white mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">Help Center</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">API Docs</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">Blog</a></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="font-semibold text-text-light dark:text-white mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-primary-dark">Cookie Settings</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-semibold text-text-light dark:text-white mb-3">Get in Touch</h4>
            <p className="text-sm">support@chatflow.com</p>
            <div className="flex space-x-4 mt-3">
              {/* Placeholder for social media icons */}
              <a href="#"><Zap size={20} className="hover:text-primary dark:hover:text-primary-dark" /></a>
              <a href="#"><Lock size={20} className="hover:text-primary dark:hover:text-primary-dark" /></a>
              <a href="#"><Users size={20} className="hover:text-primary dark:hover:text-primary-dark" /></a>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center text-sm border-t border-gray-300 dark:border-gray-700 pt-6">
          &copy; {new Date().getFullYear()} ChatFlow, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
export default Footer

