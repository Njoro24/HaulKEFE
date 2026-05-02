import { Thermometer, Package } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({ children }) => {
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
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {children}
    </div>
  );
};

export const Services = () => {
  const services = [
    {
      id: 'cold',
      title: 'Cold Chain',
      description: 'Perishable goods, produce, dairy, fish, flowers in refrigerated trucks',
      icon: Thermometer,
      accentColor: 'border-l-primary',
      hoverAccent: 'hover:border-l-accent',
    },
    {
      id: 'standard',
      title: 'Standard Cargo',
      description: 'Bales, tools, hardware, building materials in regular trucks',
      icon: Package,
      accentColor: 'border-l-accent',
      hoverAccent: 'hover:border-l-primary',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">
              What We Move
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Specialized logistics for every cargo type. From perishables to heavy goods.
            </p>
          </div>
        </ScrollReveal>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.id}>
                <div
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  className={`group relative border-l-8 ${service.accentColor} ${service.hoverAccent} rounded-2xl p-8 bg-dark text-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
                >
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white/20 transition-all duration-300">
                    <Icon className="w-8 h-8 text-accent group-hover:text-primary transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* CTA Link */}
                  <button
                    className="inline-flex items-center gap-2 font-medium text-accent hover:text-primary transition-colors duration-300 hover:gap-3 bg-none border-none cursor-pointer p-0"
                  >
                    Learn more
                    <span className="text-lg">→</span>
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
