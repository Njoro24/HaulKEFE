import { Truck, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-footer text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <span className="font-heading font-bold text-lg">
                Haul<span className="text-accent">KE</span>
              </span>
            </div>
            <p className="text-white/60 text-sm mb-6">
              Kenya's freight network built for speed.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 text-sm">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-accent transition-colors">Twitter</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-accent transition-colors">LinkedIn</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-accent transition-colors">Instagram</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/60 hover:text-accent transition-colors bg-none border-none cursor-pointer p-0">
                  How it Works
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/60 hover:text-accent transition-colors bg-none border-none cursor-pointer p-0">
                  Services
                </button>
              </li>
              <li>
                <Link to="/drivers" className="text-white/60 hover:text-accent transition-colors">
                  For Drivers
                </Link>
              </li>
              <li>
                <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/60 hover:text-accent transition-colors bg-none border-none cursor-pointer p-0">
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="font-heading font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors cursor-pointer">
                <Mail className="w-5 h-5 shrink-0" />
                <span>hello@haulke.co.ke</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors cursor-pointer">
                <Phone className="w-5 h-5 shrink-0" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors cursor-pointer">
                <MapPin className="w-5 h-5 shrink-0" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2026 HaulKE. All rights reserved. Made in Kenya.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="https://haulke.co.ke/privacy" className="text-white/60 hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="https://haulke.co.ke/terms" className="text-white/60 hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
