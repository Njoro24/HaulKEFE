import { FileText, Zap, CreditCard, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {children}
    </div>
  );
};

export const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: 'Post',
      description: 'List your cargo with details, photos, and pickup location',
      icon: FileText,
    },
    {
      number: 2,
      title: 'Match',
      description: 'Get matched with verified drivers on your route',
      icon: Zap,
    },
    {
      number: 3,
      title: 'Pay',
      description: 'Secure payment held in escrow until delivery',
      icon: CreditCard,
    },
    {
      number: 4,
      title: 'Track',
      description: 'Real-time GPS tracking from pickup to delivery',
      icon: MapPin,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four simple steps to move your cargo safely and affordably
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Dashed connecting line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary" style={{backgroundImage: 'repeating-linear-gradient(90deg, #1B5E37 0px, #1B5E37 10px, transparent 10px, transparent 20px)'}}></div>

          {/* Steps */}
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.number} delay={index * 100}>
                  <div className="flex flex-col items-center group">
                    {/* Circle */}
                    <div className="relative mb-8">
                      <div className="w-24 h-24 rounded-full bg-white border-4 border-primary flex items-center justify-center group-hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl hover:border-accent">
                        <div className="text-center">
                          <div className="font-heading text-3xl font-bold text-primary group-hover:text-accent transition-colors">
                            {step.number}
                          </div>
                        </div>
                      </div>
                      <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300 animate-pulse"></div>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="font-heading text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
