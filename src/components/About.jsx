import { Users, Globe, Zap, Lock, FileText, CreditCard, MapPin } from 'lucide-react';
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

export const About = () => {
  return (
    <section id="about" className="py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
          {/* Left Column */}
          <ScrollReveal>
            <div>
              <h2 className="font-heading text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Built for Kenya.
                <span className="block text-primary">Scaling Across Africa.</span>
              </h2>

              {/* Cold Chain vs Standard */}
              <div className="space-y-8 mb-8">
                <div>
                  <h3 className="font-heading text-xl font-bold text-primary mb-4">Cold Chain Cargo</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      Perishable goods & produce
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      Dairy, fish & flowers
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      Premium rates for refrigerated trucks
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-bold text-accent mb-4">Standard Cargo</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-accent"></span>
                      Bales, tools & hardware
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-accent"></span>
                      Building materials
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-accent"></span>
                      Flexible scheduling & routes
                    </li>
                  </ul>
                </div>
              </div>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                HaulKE connects cargo owners with trusted drivers, reducing empty truck runs and cutting food loss across East Africa. We're building the freight network Kenya deserves.
              </p>

              <button className="px-8 py-3 border-2 border-primary text-primary font-heading font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300">
                Learn more about us
              </button>
            </div>
          </ScrollReveal>

          {/* Right Column - Stats Cards */}
          <ScrollReveal delay={100}>
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, label: '500+', value: 'Drivers Onboarded' },
                  { icon: Globe, label: '15+', value: 'Counties Operating' },
                  { icon: Zap, label: '2', value: 'Freight Types' },
                  { icon: Lock, label: '100%', value: 'Escrow Protected' },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="bg-primary rounded-xl p-6 text-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                      <Icon className="w-8 h-8 text-accent mb-3" />
                      <p className="font-heading text-2xl font-bold">{stat.label}</p>
                      <p className="text-white/70 text-sm">{stat.value}</p>
                    </div>
                  );
                })}
              </div>

              {/* 4-Step Flow */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h4 className="font-heading font-bold text-gray-900 mb-6">How It Works</h4>
                <div className="space-y-4">
                  {[
                    { icon: FileText, label: 'Post', color: 'text-primary' },
                    { icon: Zap, label: 'Match', color: 'text-accent' },
                    { icon: CreditCard, label: 'Pay', color: 'text-primary' },
                    { icon: MapPin, label: 'Track', color: 'text-accent' },
                  ].map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center ${step.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-heading font-bold text-gray-900">{step.label}</span>
                        {idx < 3 && <div className="flex-1 h-0.5 bg-gray-200 ml-2"></div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
