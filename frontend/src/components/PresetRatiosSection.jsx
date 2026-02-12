import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const PresetRatiosSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const presets = [
    {
      ratio: '1:1',
      label: 'Square',
      description: 'Perfect for Instagram posts and profile pictures',
      icon: 'Square',
      popular: true,
      dimensions: '1080 × 1080',
      color: 'from-pink-500 to-rose-600',
    },
    {
      ratio: '4:3',
      label: 'Classic',
      description: 'Traditional photo format for prints and albums',
      icon: 'RectangleHorizontal',
      popular: false,
      dimensions: '1200 × 900',
      color: 'from-indigo-500 to-purple-600',
    },
    {
      ratio: '16:9',
      label: 'Widescreen',
      description: 'Ideal for YouTube thumbnails and desktop wallpapers',
      icon: 'Monitor',
      popular: true,
      dimensions: '1920 × 1080',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      ratio: '9:16',
      label: 'Portrait',
      description: 'Made for Instagram Stories and TikTok',
      icon: 'Smartphone',
      popular: true,
      dimensions: '1080 × 1920',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      ratio: '3:2',
      label: 'DSLR',
      description: 'Standard camera sensor ratio for photographers',
      icon: 'Camera',
      popular: false,
      dimensions: '1800 × 1200',
      color: 'from-amber-500 to-orange-600',
    },
    {
      ratio: 'Custom',
      label: 'Custom',
      description: 'Create your own dimensions for any use case',
      icon: 'Settings2',
      popular: false,
      dimensions: 'Any size',
      color: 'from-slate-500 to-slate-600',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 md:mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
            <Icon name="Ratio" className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Popular Presets
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Perfect{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Aspect Ratios
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Choose from optimized presets for every platform, or create your own custom dimensions.
          </p>
        </div>

        {/* Presets Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {presets.map((preset, index) => (
            <Link
              key={preset.ratio}
              to="/presets"
              className={`group relative p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg shadow-black/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Popular Badge */}
              {preset.popular && (
                <div className="absolute -top-2 -right-2 px-2 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-xs font-bold text-white shadow-lg">
                  Popular
                </div>
              )}

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${preset.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={preset.icon} className="w-6 h-6 text-white" />
              </div>

              {/* Ratio Display */}
              <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">
                {preset.ratio}
              </div>
              <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
                {preset.label}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">
                {preset.description}
              </p>
              <div className="text-xs text-slate-400 dark:text-slate-500">
                {preset.dimensions}
              </div>

              {/* Hover Arrow */}
              <Icon
                name="ArrowUpRight"
                className="absolute bottom-4 right-4 w-5 h-5 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className={`text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link
            to="/presets"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 text-slate-700 dark:text-slate-300 font-medium hover:bg-white/20 dark:hover:bg-slate-800/50 transition-all duration-300 group"
          >
            <span>View All Presets</span>
            <Icon name="ArrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PresetRatiosSection;