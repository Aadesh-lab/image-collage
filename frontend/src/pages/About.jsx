import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const About = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const missionPoints = [
    {
      icon: 'Sparkles',
      title: 'Effortless Creation',
      description: 'Transform scattered photos into stunning visual stories without any design expertise.',
    },
    {
      icon: 'Zap',
      title: 'Intelligent Automation',
      description: 'Our algorithms analyze aspect ratios and compositions to create perfectly balanced layouts.',
    },
    {
      icon: 'Heart',
      title: 'Preserving Memories',
      description: 'Every photo tells a story. We help you weave them together beautifully.',
    },
    {
      icon: 'Globe',
      title: 'Accessible to Everyone',
      description: 'Free, no sign-up required, and works seamlessly across all devices and platforms.',
    },
  ];

  const frontendTech = [
    {
      name: 'React',
      version: '18+',
      icon: 'Code2',
      color: 'from-cyan-400 to-cyan-600',
      description: 'Modern component-based UI with hooks for state management',
    },
    {
      name: 'Tailwind CSS',
      version: 'v4',
      icon: 'Palette',
      color: 'from-teal-400 to-teal-600',
      description: 'Utility-first CSS framework for rapid, responsive styling',
    },
    {
      name: 'Framer Motion',
      version: 'Latest',
      icon: 'Wand2',
      color: 'from-purple-400 to-purple-600',
      description: 'Production-ready animations and gestures for React',
    },
    {
      name: 'Vite',
      version: '5+',
      icon: 'Zap',
      color: 'from-yellow-400 to-orange-500',
      description: 'Lightning-fast build tool with HMR for instant feedback',
    },
  ];

  const backendTech = [
    {
      name: 'Go (Golang)',
      version: '1.21+',
      icon: 'Server',
      color: 'from-blue-400 to-indigo-600',
      description: 'High-performance backend runtime for blazing fast processing',
    },
    {
      name: 'Gin Framework',
      version: 'Latest',
      icon: 'Network',
      color: 'from-emerald-400 to-emerald-600',
      description: 'Lightweight HTTP web framework with excellent routing',
    },
    {
      name: 'Image Processing',
      version: 'Custom',
      icon: 'Image',
      color: 'from-pink-400 to-rose-600',
      description: 'Advanced algorithms for smart cropping and layout optimization',
    },
    {
      name: 'Cloud Storage',
      version: 'S3 Compatible',
      icon: 'Cloud',
      color: 'from-slate-400 to-slate-600',
      description: 'Scalable storage for temporary image processing',
    },
  ];

  const roadmapItems = [
    {
      quarter: 'Q1 2024',
      status: 'completed',
      title: 'Core Platform Launch',
      features: [
        'Auto-layout engine',
        'Grid & Masonry layouts',
        'Basic export options',
        'Preset templates',
      ],
    },
    {
      quarter: 'Q2 2024',
      status: 'in-progress',
      title: 'Enhanced Controls',
      features: [
        'Manual frame adjustments',
        'Drag-to-resize images',
        'Custom border styles',
        'Advanced cropping tools',
      ],
    },
    {
      quarter: 'Q3 2024',
      status: 'planned',
      title: 'Creative Tools',
      features: [
        'Text overlays & captions',
        'Filters & effects',
        'Stickers & shapes',
        'Custom fonts',
      ],
    },
    {
      quarter: 'Q4 2024',
      status: 'planned',
      title: 'Collaboration',
      features: [
        'Team workspaces',
        'Real-time collaboration',
        'Cloud save & sync',
        'Version history',
      ],
    },
  ];

  const credits = [
    {
      category: 'Frontend Libraries',
      items: [
        { name: 'React', url: 'https://react.dev', description: 'UI component library' },
        { name: 'Tailwind CSS', url: 'https://tailwindcss.com', description: 'Utility-first CSS' },
        { name: 'Framer Motion', url: 'https://framer.com/motion', description: 'Animation library' },
        { name: 'Lucide Icons', url: 'https://lucide.dev', description: 'Beautiful icons' },
      ],
    },
    {
      category: 'Backend & Infrastructure',
      items: [
        { name: 'Go', url: 'https://golang.org', description: 'Programming language' },
        { name: 'Gin', url: 'https://gin-gonic.com', description: 'Web framework' },
        { name: 'Docker', url: 'https://docker.com', description: 'Containerization' },
      ],
    },
    {
      category: 'Design Resources',
      items: [
        { name: 'Unsplash', url: 'https://unsplash.com', description: 'Stock photography' },
        { name: 'Google Fonts', url: 'https://fonts.google.com', description: 'Web fonts' },
      ],
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500';
      case 'in-progress':
        return 'bg-amber-500';
      case 'planned':
        return 'bg-slate-400 dark:bg-slate-600';
      default:
        return 'bg-slate-400';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'planned':
        return 'Planned';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      <main className="pt-28 pb-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden pb-16">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                  <Icon name="Info" className="w-4 h-4 text-indigo-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    About CollageCraft
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                  Building the Future of{' '}
                  <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                    Visual Storytelling
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                  We believe everyone deserves beautiful collages without the complexity. Our mission is to democratize design through intelligent automation.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/studio"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-xl text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <Icon name="Sparkles" className="w-5 h-5" />
                    Try It Now
                  </Link>
                  <a
                    href="https://github.com/collagecraft"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 text-slate-700 dark:text-slate-300 font-medium hover:bg-white/80 dark:hover:bg-slate-800/60 transition-all duration-300"
                  >
                    <Icon name="Github" className="w-5 h-5" />
                    View Source
                  </a>
                </div>
              </div>
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format"
                    alt="Team collaboration"
                    className="w-full h-auto"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Team';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>
                {/* Floating Stats */}
                <div className="absolute -bottom-6 -left-6 p-4 rounded-2xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                      <Icon name="Users" className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">10K+</p>
                      <p className="text-sm text-slate-500">Happy Users</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 p-4 rounded-2xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center">
                      <Icon name="Image" className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">50K+</p>
                      <p className="text-sm text-slate-500">Collages Created</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section
          id="mission"
          ref={(el) => (sectionRefs.current.mission = el)}
          className="py-16 md:py-24"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-1000 ${visibleSections.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                <Icon name="Target" className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Our Mission
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                Why Automated{' '}
                <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  Balanced Collages
                </span>{' '}
                Matter
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                In a world overflowing with photos, the challenge isn't capturing moments—it's presenting them beautifully. Manual arrangement is tedious, and generic tools produce generic results.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {missionPoints.map((point, index) => (
                <div
                  key={point.title}
                  className={`p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${visibleSections.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-4">
                    <Icon name={point.icon} className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section
          id="tech"
          ref={(el) => (sectionRefs.current.tech = el)}
          className="py-16 md:py-24 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-1000 ${visibleSections.tech ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                <Icon name="Cpu" className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Technology Stack
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                Built with{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
                  Modern Tech
                </span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                We leverage cutting-edge technologies to deliver a fast, reliable, and delightful experience.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Frontend */}
              <div className={`transition-all duration-1000 delay-200 ${visibleSections.tech ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                    <Icon name="Monitor" className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Frontend</h3>
                </div>
                <div className="space-y-4">
                  {frontendTech.map((tech) => (
                    <div
                      key={tech.name}
                      className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon name={tech.icon} className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-900 dark:text-white">{tech.name}</h4>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400">
                              {tech.version}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{tech.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div className={`transition-all duration-1000 delay-400 ${visibleSections.tech ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <Icon name="Server" className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Backend</h3>
                </div>
                <div className="space-y-4">
                  {backendTech.map((tech) => (
                    <div
                      key={tech.name}
                      className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon name={tech.icon} className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-900 dark:text-white">{tech.name}</h4>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400">
                              {tech.version}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{tech.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap Section */}
        <section
          id="roadmap"
          ref={(el) => (sectionRefs.current.roadmap = el)}
          className="py-16 md:py-24"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-1000 ${visibleSections.roadmap ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                <Icon name="Map" className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Product Roadmap
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                What's{' '}
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Coming Next
                </span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                We're constantly improving CollageCraft. Here's a glimpse of our upcoming features and enhancements.
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-amber-500 to-slate-300 dark:to-slate-700" />

              <div className="space-y-8 lg:space-y-0">
                {roadmapItems.map((item, index) => (
                  <div
                    key={item.quarter}
                    className={`relative lg:flex items-center transition-all duration-1000 ${visibleSections.roadmap ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    {/* Content Card */}
                    <div className={`lg:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'}`}>
                      <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                          <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ backgroundColor: getStatusColor(item.status).replace('bg-', '') }}>
                            <span className={`inline-block w-2 h-2 rounded-full ${getStatusColor(item.status)} mr-1.5`} />
                            {getStatusLabel(item.status)}
                          </span>
                          <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                            {item.quarter}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                          {item.title}
                        </h3>
                        <ul className={`space-y-2 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
                          {item.features.map((feature, fIndex) => (
                            <li key={fIndex} className={`flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                              <Icon name="Check" className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Timeline Dot */}
                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-4 border-indigo-500 items-center justify-center z-10">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(item.status)}`} />
                    </div>

                    {/* Spacer for opposite side */}
                    <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Credits Section */}
        <section
          id="credits"
          ref={(el) => (sectionRefs.current.credits = el)}
          className="py-16 md:py-24 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-100 dark:from-slate-900/50 to-transparent" />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-1000 ${visibleSections.credits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                <Icon name="Heart" className="w-4 h-4 text-rose-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Credits & Attributions
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                Built on the Shoulders of{' '}
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                  Giants
                </span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                CollageCraft wouldn't be possible without these amazing open-source projects and resources.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {credits.map((category, catIndex) => (
                <div
                  key={category.category}
                  className={`rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg overflow-hidden transition-all duration-1000 ${visibleSections.credits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${catIndex * 150}ms` }}
                >
                  <div className="p-4 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 border-b border-white/20 dark:border-slate-700/30">
                    <h3 className="font-bold text-slate-900 dark:text-white">{category.category}</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    {category.items.map((item) => (
                      <a
                        key={item.name}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-white/50 dark:hover:bg-slate-700/30 transition-colors group"
                      >
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {item.name}
                          </p>
                          <p className="text-sm text-slate-500">{item.description}</p>
                        </div>
                        <Icon name="ExternalLink" className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-600" />
              <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />

              <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                  Ready to Create Something
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-emerald-200">
                    Beautiful?
                  </span>
                </h2>
                <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
                  Join thousands of creators who trust CollageCraft for their visual storytelling needs.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/studio"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-white rounded-xl text-indigo-600 font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <Icon name="Sparkles" className="w-5 h-5" />
                    <span>Start Creating</span>
                    <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/help"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white font-medium hover:bg-white/20 transition-all duration-300"
                  >
                    <Icon name="BookOpen" className="w-5 h-5" />
                    <span>Learn More</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;