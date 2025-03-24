import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CiSearch } from 'react-icons/ci';
import { Link } from 'react-router-dom';
import { FiUpload, FiX, FiMenu } from 'react-icons/fi';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logo from '../assets/images/brandLogo.png';

gsap.registerPlugin(ScrollTrigger);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  const navLinks = [
    { path: '/today', name: 'Today' },
    { path: '/watch', name: 'Watch' },
    { path: '/about', name: 'About' },
    { path: '/business', name: 'Business' },
    { path: '/blog', name: 'Blog' }
  ];

  useEffect(() => {
    // Animate header on mount
    gsap.from(headerRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'power4.out'
    });

    // Animate nav links
    gsap.from('.nav-item', {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      delay: 0.2,
      scrollTrigger: {
        trigger: headerRef.current,
        start: 'top center'
      }
    });

    // Detect scroll for header shadow effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleFileUpload = (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      console.log('Uploaded file:', file.name);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed w-full top-0 z-50 backdrop-blur-md transition-shadow duration-300 ${
        isScrolled ? 'shadow-lg' : 'shadow-none'
      } bg-white/80 dark:bg-gray-900/80`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-2 transform transition-transform hover:scale-105">
            <img src={logo} alt="Bleepgot Logo" className="w-10 h-10 object-cover rounded-full border-2 border-emerald-500/30 p-1" />
            <span className="text-xl font-bold text-gray-800 dark:text-white">Bleepgot</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="nav-item text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-emerald-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative hidden sm:flex items-center">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-10 py-2 w-48 bg-white/90 dark:bg-gray-800/90 rounded-lg border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
              />
              <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
            </div>

            {/* Upload Button */}
            <label htmlFor="file-upload" className="hidden sm:flex items-center px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all cursor-pointer">
              <FiUpload className="mr-2" />
              <span>Upload</span>
              <input type="file" id="file-upload" className="hidden" onChange={handleFileUpload} />
            </label>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-emerald-500">
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-gray-800 shadow-lg py-4 px-6">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((item, index) => (
                <Link key={index} to={item.path} className="text-gray-600 dark:text-gray-300 hover:text-emerald-500 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Search */}
            <div className="mt-4 relative">
              <input type="text" placeholder="Search..." className="w-full pl-4 pr-10 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            {/* Mobile Upload */}
            <label htmlFor="file-upload" className="mt-4 flex items-center justify-center px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
              <FiUpload className="mr-2" />
              <span>Upload</span>
              <input type="file" id="file-upload" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
