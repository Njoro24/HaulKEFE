import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import HaulKELogo from './HaulKELogo';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/30 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button onClick={scrollToTop} className="flex items-center gap-2 group hover:opacity-80 transition-opacity">
          <HaulKELogo size={32} />
          <span className="font-heading font-bold text-xl text-gray-900">
            Haul<span className="text-primary">KE</span>
          </span>
        </button>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-sm font-medium text-gray-700 hover:text-primary transition-colors relative group bg-none border-none cursor-pointer p-0"
          >
            How it works
            <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 -translate-x-1/2"></span>
          </button>
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-sm font-medium text-gray-700 hover:text-primary transition-colors relative group bg-none border-none cursor-pointer p-0"
          >
            Services
            <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 -translate-x-1/2"></span>
          </button>
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-sm font-medium text-gray-700 hover:text-primary transition-colors relative group bg-none border-none cursor-pointer p-0"
          >
            About Us
            <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 -translate-x-1/2"></span>
          </button>
          <Link
            to="/drivers"
            className="text-sm font-medium text-gray-700 hover:text-primary transition-colors relative group"
          >
            For Drivers
            <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 -translate-x-1/2"></span>
          </Link>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="px-6 py-2.5 bg-primary text-white rounded-full font-medium text-sm hover:bg-primary-dark transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-primary-dark transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </Link>
        </div>
      </div>
    </nav>
  );
};
