import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CheckCircle2, TrendingUp, Shield, MapPin, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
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

export const DriversPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen bg-primary pt-32 pb-20 overflow-hidden flex items-center">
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
            <h1 className="font-heading text-7xl md:text-8xl font-bold text-white mb-8 leading-tight">
              Your Truck Earns Money.
              <span className="block text-accent">Even on Return Trips.</span>
            </h1>

            <p className="text-xl text-white/80 mb-12 max-w-2xl font-body leading-relaxed">
              Register once, get matched with cargo on your route, deliver securely and get paid — all through HaulKE. No broker. No calls. No empty returns.
            </p>

            <Link
              to="/register"
              className="inline-flex px-8 py-4 bg-accent text-primary font-heading font-bold rounded-full hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Register as Driver
            </Link>
          </div>
        </div>
      </section>

      {/* What You Earn */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-16 text-center">
              What You Earn
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Standard Cargo */}
            <ScrollReveal delay={0}>
              <div className="bg-off-white rounded-2xl p-8 border-l-8 border-l-accent">
                <p className="text-sm uppercase tracking-widest text-gray-600 mb-2">Standard Cargo</p>
                <div className="font-heading text-5xl font-bold text-primary mb-2">
                  KSh 8K–35K
                </div>
                <p className="text-gray-600 text-sm mb-4">Per trip</p>
                <p className="text-gray-600 text-sm">Depends on route distance and payload weight</p>
              </div>
            </ScrollReveal>

            {/* Cold Chain */}
            <ScrollReveal delay={100}>
              <div className="bg-off-white rounded-2xl p-8 border-l-8 border-l-primary">
                <p className="text-sm uppercase tracking-widest text-gray-600 mb-2">Cold Chain</p>
                <div className="font-heading text-5xl font-bold text-primary mb-2">
                  KSh 15K–60K
                </div>
                <p className="text-gray-600 text-sm mb-4">Per trip</p>
                <p className="text-gray-600 text-sm">Refrigerated trucks command premium rates</p>
              </div>
            </ScrollReveal>

            {/* No Broker Cut */}
            <ScrollReveal delay={200}>
              <div className="bg-off-white rounded-2xl p-8 border-l-8 border-l-accent">
                <p className="text-sm uppercase tracking-widest text-gray-600 mb-2">Platform Fee</p>
                <div className="font-heading text-5xl font-bold text-primary mb-2">
                  0%
                </div>
                <p className="text-gray-600 text-sm mb-4">Broker cut</p>
                <p className="text-gray-600 text-sm">You keep what you earn. HaulKE charges a small platform fee only</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Drivers Choose HaulKE */}
      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-16 text-center">
              Why Drivers Choose HaulKE
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: 'Secure Escrow',
                description: 'Always get paid. Funds held securely until delivery confirmed.',
              },
              {
                icon: MapPin,
                title: 'Matched to Your Route',
                description: 'Cargo matched to your route & schedule. No detours.',
              },
              {
                icon: Clock,
                title: 'Real-Time Tracking',
                description: 'Trip tracking in-app. Shipper knows exactly where you are.',
              },
              {
                icon: Star,
                title: 'Rated Shippers',
                description: 'Know who you haul for. See shipper profiles & ratings.',
              },
              {
                icon: TrendingUp,
                title: 'Build Reputation',
                description: 'Higher ratings unlock more premium cargo opportunities.',
              },
              {
                icon: CheckCircle2,
                title: 'No Middlemen',
                description: 'Direct connection with shippers. No brokers. No calls.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 50}>
                  <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Steps to Get Started */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-16 text-center">
              Steps to Get Started
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  number: 1,
                  title: 'Create Your Driver Account',
                  description: 'Sign up with your name, email and phone number on the HaulKE app or website.',
                },
                {
                  number: 2,
                  title: 'Submit Your Truck Details',
                  description: 'Upload 3 photos of your truck (plate must be visible), set your truck type, payload capacity and primary route.',
                },
                {
                  number: 3,
                  title: 'Get Verified in 24 Hours',
                  description: 'The HaulKE team reviews your profile and truck. You\'ll be approved within 24 hours.',
                },
                {
                  number: 4,
                  title: 'Accept Cargo & Go',
                  description: 'Browse available loads on your route, accept a job, pick up and deliver. Payment releases automatically on delivery.',
                },
                {
                  number: 5,
                  title: 'Rate & Build Your Reputation',
                  description: 'Both you and the shipper rate each other. Higher ratings unlock more premium cargo opportunities.',
                },
              ].map((step, idx) => (
                <ScrollReveal key={idx} delay={idx * 50}>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-heading font-bold text-lg">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Driver Requirements */}
      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-16 text-center">
              What You Need to Register
            </h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="font-heading text-2xl font-bold text-gray-900 mb-8">Driver Requirements</h3>
                
                <div className="space-y-4">
                  {[
                    'Full name',
                    'Email address',
                    'Phone number',
                    'Profile photo (selfie)',
                    '3 photos of truck (plate visible)',
                    'Truck type: standard or refrigerated',
                    'Payload capacity (tonnes)',
                    'Primary operating route',
                  ].map((req, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="text-sm text-gray-700">
                    <span className="font-bold text-primary">Verified within 24 hrs</span> by the HaulKE team when you click submit.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Ready to earn with HaulKE?
            </h2>
            <p className="text-xl text-white/80 mb-10">
              Join hundreds of drivers already making money on every trip.
            </p>
            <Link
              to="/register"
              className="inline-flex px-8 py-4 bg-accent text-primary font-heading font-bold rounded-full hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Register Now
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};
