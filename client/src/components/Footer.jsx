import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import { SiGmail } from 'react-icons/si';

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-slate-100 to-white dark:from-gray-900 dark:to-gray-800 pt-16 mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">
              Bleepgot
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Empowering creativity through innovative DIY solutions and inspiration.
            </p>
            <div className="flex space-x-4">
              {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 bg-white dark:bg-gray-700 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <Icon className="w-5 h-5 text-gray-600 dark:text-gray-300 hover:text-emerald-500" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Explore</h4>
            <ul className="space-y-2">
              {['Today', 'Trending', 'Categories', 'Featured'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-emerald-500 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <SiGmail className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <span className="text-gray-600 dark:text-gray-300">support@bleepgot.com</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                123 Creative Lane<br />
                Innovation City, IN 45678
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Newsletter</h4>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:border-gray-600"
              />
              <button
                type="submit"
                className="w-full py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright & Back to Top */}
        <div className="border-t border-gray-200 dark:border-gray-700 py-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 dark:text-gray-300 mb-4 md:mb-0">
            © {year} Bleepgot. All rights reserved.
          </div>
          
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-emerald-500 hover:text-emerald-600 transition-colors"
          >
            <span>Back to Top</span>
            <FiArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-20" />
    </footer>
  );
};

export default Footer;
