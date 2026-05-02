import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen bg-primary pt-32 pb-20 overflow-hidden flex items-center">
      {/* Diagonal stripe texture overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id="diagonals" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="2"/>
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#diagonals)"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl">
          {/* Headline */}
          <h1 className="font-heading text-7xl md:text-8xl font-bold text-white mb-8 leading-tight">
            Kenya's Freight Network
            <span className="block text-accent">Built for Speed</span>
          </h1>

          {/* Subtext */}
          <p className="text-xl text-white/80 mb-12 max-w-2xl font-body leading-relaxed">
            Connect with verified truck drivers in real-time. Track shipments live. Pay securely. No middlemen, no delays.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/register"
              className="px-8 py-4 bg-accent text-primary font-heading font-bold rounded-full hover:bg-amber-600 transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-amber-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            </Link>
            <button className="px-8 py-4 border-2 border-white text-white font-heading font-bold rounded-full hover:bg-white/10 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
