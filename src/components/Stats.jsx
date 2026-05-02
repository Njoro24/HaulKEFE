import { useEffect, useRef, useState } from 'react';

const StatCounter = ({ value, label, suffix = '' }) => {
  const [count, setCount] = useState(0);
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

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseInt(value);
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-7xl md:text-8xl font-bold text-accent mb-2">
        {count}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="text-white/70 font-body text-sm uppercase tracking-widest">{label}</p>
    </div>
  );
};

export const Stats = () => {
  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <StatCounter value="48" suffix="B" label="Food lost in Africa annually" />
          <div className="hidden md:block h-24 border-l border-accent/30"></div>
          <StatCounter value="60" suffix="%" label="Trucks return empty" />
          <div className="hidden md:block h-24 border-l border-accent/30"></div>
          <StatCounter value="40" suffix="%" label="Cheaper rates vs traditional" />
        </div>
      </div>
    </section>
  );
};
