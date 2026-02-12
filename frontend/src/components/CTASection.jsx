import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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
    <section ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Main Card */}
          <div className="relative overflow-hidden rounded-3xl">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-600" />
            
            {/* Animated Blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

            {/* Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />

            {/* Content */}
            <div className="relative px-8 py-16 md:px-16 md:py-24 text-center">
              {/* Floating Icons */}
              <div className="hidden md:block absolute top-12 left-12 p-3 rounded-2xl bg-white/10 backdrop-blur-sm animate-bounce" style={{ animationDuration: '3s' }}>
                <Icon name="Image" className="w-6 h-6 text-white" />
              </div>
              <div className="hidden md:block absolute top-24 right-16 p-3 rounded-2xl bg-white/10 backdrop-blur-sm animate-bounce" style={{ animationDuration: '3.5s' }}>
                <Icon name="Layers" className="w-6 h-6 text-white" />
              </div>
              <div className="hidden md:block absolute bottom-16 left-20 p-3 rounded-2xl bg-white/10 backdrop-blur-sm animate-bounce" style={{ animationDuration: '2.5s' }}>
                <Icon name="Sparkles" className="w-6 h-6 text-white" />
              </div>
              <div className="hidden md:block absolute bottom-24 right-12 p-3 rounded-2xl bg-white/10 backdrop-blur-sm animate-bounce" style={{ animationDuration: '4s' }}>
                <Icon name="Download" className="w-6 h-6 text-white" />
              </div>

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-8">
                <Icon name="Rocket" className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">
                  Ready to create something amazing?
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Start Creating Your
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-emerald-200">
                  Perfect Collage Now
                </span>
              </h2>

              {/* Subtext */}
              <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                Join thousands of creators who use CollageCraft to bring their photo collections to life. 
                No account needed, completely free, and ready in seconds.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/studio"
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white rounded-xl text-indigo-600 font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <Icon name="Sparkles" className="w-5 h-5" />
                  <span>Start Now — It's Free</span>
                  <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/presets"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white font-medium hover:bg-white/20 transition-all duration-300"
                >
                  <Icon name="LayoutGrid" className="w-5 h-5" />
                  <span>Browse Presets</span>
                </Link>
              </div>

              {/* Trust Line */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-white/60">
                <div className="flex items-center gap-2">
                  <Icon name="Check" className="w-4 h-4 text-emerald-300" />
                  <span>No sign-up required</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-white/30" />
                <div className="flex items-center gap-2">
                  <Icon name="Check" className="w-4 h-4 text-emerald-300" />
                  <span>100% free to use</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-white/30" />
                <div className="flex items-center gap-2">
                  <Icon name="Check" className="w-4 h-4 text-emerald-300" />
                  <span>Export in HD quality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;