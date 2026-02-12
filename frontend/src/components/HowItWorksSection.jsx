import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const HowItWorksSection = () => {
  const [visibleSteps, setVisibleSteps] = useState([]);
  const sectionRef = useRef(null);

  const steps = [
    {
      icon: 'Upload',
      title: 'Upload Photos',
      description: 'Drag and drop your photos or click to browse. Support for JPG, PNG, and WebP formats.',
      color: 'from-indigo-500 to-indigo-600',
      shadowColor: 'shadow-indigo-500/30',
      number: '01',
    },
    {
      icon: 'Wand2',
      title: 'Auto Layout',
      description: 'Our intelligent engine analyzes your photos and arranges them in the perfect layout automatically.',
      color: 'from-cyan-500 to-cyan-600',
      shadowColor: 'shadow-cyan-500/30',
      number: '02',
    },
    {
      icon: 'Download',
      title: 'Export',
      description: 'Download your collage in high resolution. Perfect for social media, print, or sharing.',
      color: 'from-emerald-500 to-emerald-600',
      shadowColor: 'shadow-emerald-500/30',
      number: '03',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            steps.forEach((_, index) => {
              setTimeout(() => {
                setVisibleSteps((prev) => [...new Set([...prev, index])]);
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
            <Icon name="Zap" className="w-4 h-4 text-cyan-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Simple 3-Step Process
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            How It{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Create professional photo collages in just three simple steps. No design skills required.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`relative group transition-all duration-700 ${visibleSteps.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-full w-full h-px bg-gradient-to-r from-slate-300 dark:from-slate-700 to-transparent z-0" />
              )}

              {/* Card */}
              <div className="relative p-8 rounded-3xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 group-hover:-translate-y-2">
                {/* Step Number */}
                <span className="absolute -top-4 -right-4 text-7xl font-bold text-slate-100 dark:text-slate-800 select-none">
                  {step.number}
                </span>

                {/* Icon */}
                <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg ${step.shadowColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={step.icon} className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow Indicator */}
                <div className="mt-6 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm">Learn more</span>
                  <Icon name="ArrowRight" className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;