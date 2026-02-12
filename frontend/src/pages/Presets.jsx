import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import PresetCard from '../components/PresetCard';
import PresetModal from '../components/PresetModal';

const Presets = () => {
  const [presets, setPresets] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Mock presets data
  const mockPresets = [
    {
      id: 'instagram-square',
      name: 'Instagram Square',
      description: 'Perfect 1:1 ratio for Instagram feed posts with clean grid layout.',
      thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop&auto=format',
      ratio: '1:1',
      spacing: 8,
      cornerRadius: 12,
      layoutMode: 'grid',
      backgroundColor: '#FFFFFF',
      bestFor: 'Social Media',
      popular: true,
      category: 'social',
      useCases: ['Instagram Posts', 'Profile Pictures', 'Product Showcases', 'Photo Collections'],
    },
    {
      id: 'youtube-thumbnail',
      name: 'YouTube Thumbnail',
      description: 'Widescreen 16:9 format optimized for YouTube video thumbnails.',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop&auto=format',
      ratio: '16:9',
      spacing: 4,
      cornerRadius: 8,
      layoutMode: 'auto',
      backgroundColor: '#000000',
      bestFor: 'Video Platforms',
      popular: true,
      category: 'video',
      useCases: ['YouTube Thumbnails', 'Video Covers', 'Desktop Wallpapers', 'Presentations'],
    },
    {
      id: 'instagram-story',
      name: 'Instagram Story',
      description: 'Vertical 9:16 format perfect for Instagram and TikTok stories.',
      thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=450&h=800&fit=crop&auto=format',
      ratio: '9:16',
      spacing: 6,
      cornerRadius: 16,
      layoutMode: 'masonry',
      backgroundColor: '#F3F4F6',
      bestFor: 'Stories',
      popular: true,
      category: 'social',
      useCases: ['Instagram Stories', 'TikTok Videos', 'Mobile Wallpapers', 'Pinterest Pins'],
    },
    {
      id: 'classic-print',
      name: 'Classic Print',
      description: 'Traditional 4:3 ratio ideal for printing and photo albums.',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format',
      ratio: '4:3',
      spacing: 12,
      cornerRadius: 4,
      layoutMode: 'grid',
      backgroundColor: '#FFFFFF',
      bestFor: 'Print',
      popular: false,
      category: 'print',
      useCases: ['Photo Albums', 'Prints', 'Framed Pictures', 'Gallery Displays'],
    },
    {
      id: 'dslr-standard',
      name: 'DSLR Standard',
      description: 'Professional 3:2 ratio matching standard camera sensor dimensions.',
      thumbnail: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=900&h=600&fit=crop&auto=format',
      ratio: '3:2',
      spacing: 8,
      cornerRadius: 0,
      layoutMode: 'auto',
      backgroundColor: '#1F2937',
      bestFor: 'Photography',
      popular: false,
      category: 'photography',
      useCases: ['Photography Portfolios', 'Client Galleries', 'Photo Exhibitions', 'Professional Prints'],
    },
    {
      id: 'pinterest-pin',
      name: 'Pinterest Pin',
      description: 'Tall format optimized for Pinterest with high engagement.',
      thumbnail: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=600&fit=crop&auto=format',
      ratio: '2:3',
      spacing: 10,
      cornerRadius: 20,
      layoutMode: 'masonry',
      backgroundColor: '#FEF3C7',
      bestFor: 'Pinterest',
      popular: true,
      category: 'social',
      useCases: ['Pinterest Pins', 'Mood Boards', 'Recipe Cards', 'DIY Tutorials'],
    },
    {
      id: 'facebook-cover',
      name: 'Facebook Cover',
      description: 'Ultra-wide format for Facebook page and profile covers.',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=450&fit=crop&auto=format',
      ratio: '2.7:1',
      spacing: 0,
      cornerRadius: 0,
      layoutMode: 'auto',
      backgroundColor: '#3B82F6',
      bestFor: 'Facebook',
      popular: false,
      category: 'social',
      useCases: ['Facebook Covers', 'LinkedIn Banners', 'Twitter Headers', 'Email Headers'],
    },
    {
      id: 'minimal-grid',
      name: 'Minimal Grid',
      description: 'Clean minimal layout with generous spacing and soft corners.',
      thumbnail: 'https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=600&h=600&fit=crop&auto=format',
      ratio: '1:1',
      spacing: 16,
      cornerRadius: 24,
      layoutMode: 'grid',
      backgroundColor: '#F9FAFB',
      bestFor: 'Portfolios',
      popular: false,
      category: 'portfolio',
      useCases: ['Design Portfolios', 'Art Collections', 'Product Catalogs', 'Minimalist Designs'],
    },
    {
      id: 'masonry-creative',
      name: 'Creative Masonry',
      description: 'Dynamic Pinterest-style layout for varied image dimensions.',
      thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=800&fit=crop&auto=format',
      ratio: '4:5',
      spacing: 6,
      cornerRadius: 12,
      layoutMode: 'masonry',
      backgroundColor: '#18181B',
      bestFor: 'Creative',
      popular: true,
      category: 'portfolio',
      useCases: ['Creative Portfolios', 'Mood Boards', 'Fashion Lookbooks', 'Event Galleries'],
    },
    {
      id: 'poster-vertical',
      name: 'Poster Vertical',
      description: 'Standard poster dimensions for printing and displays.',
      thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=600&fit=crop&auto=format',
      ratio: '2:3',
      spacing: 8,
      cornerRadius: 0,
      layoutMode: 'grid',
      backgroundColor: '#FFFFFF',
      bestFor: 'Posters',
      popular: false,
      category: 'print',
      useCases: ['Event Posters', 'Movie Posters', 'Promotional Materials', 'Wall Art'],
    },
    {
      id: 'twitter-post',
      name: 'Twitter Post',
      description: 'Optimized 16:9 format for maximum engagement on Twitter.',
      thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=450&fit=crop&auto=format',
      ratio: '16:9',
      spacing: 4,
      cornerRadius: 16,
      layoutMode: 'auto',
      backgroundColor: '#0F172A',
      bestFor: 'Twitter',
      popular: false,
      category: 'social',
      useCases: ['Twitter Posts', 'Tech Announcements', 'News Graphics', 'Quote Cards'],
    },
    {
      id: 'photo-strip',
      name: 'Photo Strip',
      description: 'Fun photo booth style strip for events and memories.',
      thumbnail: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=300&h=800&fit=crop&auto=format',
      ratio: '1:3',
      spacing: 4,
      cornerRadius: 8,
      layoutMode: 'grid',
      backgroundColor: '#FFFFFF',
      bestFor: 'Events',
      popular: false,
      category: 'creative',
      useCases: ['Photo Booths', 'Event Memories', 'Scrapbooking', 'Party Favors'],
    },
  ];

  useEffect(() => {
    // TODO: connect API endpoint /api/presets [GET]
    // Simulating API fetch
    const fetchPresets = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setPresets(mockPresets);
      setIsLoading(false);
    };
    fetchPresets();
  }, []);

  const categories = [
    { id: 'all', label: 'All Presets', icon: 'LayoutGrid' },
    { id: 'social', label: 'Social Media', icon: 'Share2' },
    { id: 'video', label: 'Video', icon: 'Video' },
    { id: 'print', label: 'Print', icon: 'Printer' },
    { id: 'portfolio', label: 'Portfolio', icon: 'Briefcase' },
    { id: 'photography', label: 'Photography', icon: 'Camera' },
    { id: 'creative', label: 'Creative', icon: 'Palette' },
  ];

  const filteredPresets = presets.filter((preset) => {
    const matchesCategory = activeFilter === 'all' || preset.category === activeFilter;
    const matchesSearch =
      searchQuery === '' ||
      preset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.bestFor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const popularPresets = presets.filter((p) => p.popular);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      <main className="pt-28 pb-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden pb-12">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                <Icon name="Sparkles" className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {presets.length} Curated Presets
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                Browse{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Presets
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                Choose from our collection of professionally designed presets for every platform and use case.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-md mx-auto">
                <Icon
                  name="Search"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search presets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/70 dark:bg-slate-800/50 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-lg transition-all duration-300"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Icon name="X" className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-6">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeFilter === category.id
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon name={category.icon} className="w-4 h-4" />
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Presets */}
        {activeFilter === 'all' && searchQuery === '' && (
          <section className="py-8">
            <div className="container mx-auto px-4 md:px-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <Icon name="Flame" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Popular Presets</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Most used by our community</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {popularPresets.slice(0, 4).map((preset) => (
                  <PresetCard
                    key={preset.id}
                    preset={preset}
                    onSelect={setSelectedPreset}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Preset Grid */}
        <section className="py-8">
          <div className="container mx-auto px-4 md:px-6">
            {activeFilter !== 'all' || searchQuery !== '' ? (
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {searchQuery
                    ? `Results for "${searchQuery}"`
                    : categories.find((c) => c.id === activeFilter)?.label}
                </h2>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {filteredPresets.length} preset{filteredPresets.length !== 1 ? 's' : ''}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                  <Icon name="LayoutGrid" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">All Presets</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Complete collection</p>
                </div>
              </div>
            )}

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 overflow-hidden animate-pulse"
                  >
                    <div className="aspect-square bg-slate-200 dark:bg-slate-700" />
                    <div className="p-4 space-y-3">
                      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredPresets.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                  <Icon name="SearchX" className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No presets found</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPresets.map((preset) => (
                  <PresetCard
                    key={preset.id}
                    preset={preset}
                    onSelect={setSelectedPreset}
                  />
                ))}
              </div>
            )}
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
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-6">
                  <Icon name="Palette" className="w-4 h-4 text-white" />
                  <span className="text-sm font-medium text-white">
                    Can't find what you need?
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                  Create Your Own
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-emerald-200">
                    Custom Preset
                  </span>
                </h2>

                <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
                  Build the perfect layout settings in our Studio with full control over ratio, spacing, corners, and more.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/studio"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-white rounded-xl text-indigo-600 font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <Icon name="Sparkles" className="w-5 h-5" />
                    <span>Open Studio</span>
                    <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Preset Detail Modal */}
      {selectedPreset && (
        <PresetModal preset={selectedPreset} onClose={() => setSelectedPreset(null)} />
      )}
    </div>
  );
};

export default Presets;