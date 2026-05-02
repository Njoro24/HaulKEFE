import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const CTABanner = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
          Ready to move cargo smarter?
        </h2>
        <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
          Join thousands of shippers and drivers already using HaulKE to save time and money.
        </p>
        <Link
          to="/register"
          className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-heading font-bold rounded-full hover:bg-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl group"
        >
          Get Started Now
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};
