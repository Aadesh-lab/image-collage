import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Help = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('general');
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    message: '',
    type: 'feedback'
  });
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const faqCategories = [
    { id: 'general', label: 'General', icon: 'HelpCircle' },
    { id: 'upload', label: 'Uploading', icon: 'Upload' },
    { id: 'layout', label: 'Layouts', icon: 'LayoutGrid' },
    { id: 'export', label: 'Exporting', icon: 'Download' },
  ];

  const faqs = {
    general: [
      {
        question: 'What is CollageCraft?',
        answer: 'CollageCraft is a free online tool that helps you create beautiful photo collages with intelligent auto-layout, customizable spacing, and smart cropping. No sign-up required – just upload your photos and start creating!'
      },
      {
        question: 'Is CollageCraft free to use?',
        answer: 'Yes! CollageCraft is completely free to use with no hidden costs. You can upload images, create collages, and export them in high resolution without any watermarks or limitations.'
      },
      {
        question: 'Do I need to create an account?',
        answer: 'No account is required to use CollageCraft. Simply visit the Studio page and start creating your collage immediately. Your work is processed locally in your browser for maximum privacy.'
      },
    ],
    upload: [
      {
        question: 'What image formats are supported?',
        answer: 'CollageCraft supports the most common image formats: PNG, JPEG/JPG, and WebP. These formats cover virtually all photos from cameras, smartphones, and other sources.'
      },
      {
        question: 'What is the maximum file size for uploads?',
        answer: 'Each individual image can be up to 25MB in size. For optimal performance, we recommend using images between 1-10MB. Very large images will be automatically optimized during processing.'
      },
      {
        question: 'How many images can I upload at once?',
        answer: 'You can upload up to 50 images per collage. For the best visual results, we recommend using 4-12 images depending on your chosen layout and aspect ratio.'
      },
      {
        question: 'Can I reorder images after uploading?',
        answer: 'Yes! Simply drag and drop the thumbnails in the upload panel to reorder your images. The first images typically get priority placement in the collage layout.'
      },
    ],
    layout: [
      {
        question: 'What is the difference between Grid and Masonry layouts?',
        answer: 'Grid layout arranges all images in equal-sized cells, creating a uniform, symmetrical look. Masonry layout (like Pinterest) adapts to each image\'s natural dimensions, creating a more dynamic, flowing arrangement that preserves original aspect ratios.'
      },
      {
        question: 'How does Auto layout mode work?',
        answer: 'Auto mode analyzes your uploaded images and automatically chooses the best layout approach based on their dimensions and count. It intelligently balances visual harmony with image preservation.'
      },
      {
        question: 'What does smart cropping do?',
        answer: 'Smart cropping uses AI to identify the most important parts of each image (like faces or key subjects) and ensures they remain visible when images are cropped to fit the layout. This prevents awkward cuts through important elements.'
      },
    ],
    export: [
      {
        question: 'What export formats are available?',
        answer: 'You can export your collage in three formats: PNG (lossless, best quality), JPEG (compressed, smaller file size), and WebP (modern format with excellent compression and quality balance).'
      },
      {
        question: 'What do the resolution scales (1x, 2x, 3x, 4x) mean?',
        answer: '1x exports at standard resolution, suitable for web use. 2x (HD) doubles the resolution, great for social media. 3x and 4x create ultra-high-resolution exports perfect for printing or large displays.'
      },
      {
        question: 'Why is my export file so large?',
        answer: 'File size depends on the export format, resolution scale, and number of images. PNG files are larger but lossless. For smaller files, try JPEG or WebP format, or reduce the resolution scale.'
      },
    ],
  };

  const bestPractices = [
    {
      platform: 'Instagram Feed',
      ratio: '1:1',
      icon: 'Instagram',
      color: 'from-pink-500 to-purple-600',
      tips: [
        'Use 1:1 (square) ratio for feed posts',
        'Keep important content centered',
        '4-9 images work best for grid collages',
        'Export at 2x for crisp quality'
      ],
      image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=400&fit=crop&auto=format'
    },
    {
      platform: 'Instagram Stories',
      ratio: '9:16',
      icon: 'Smartphone',
      color: 'from-purple-500 to-pink-500',
      tips: [
        'Use 9:16 (vertical) ratio',
        'Leave space for text overlays',
        'Masonry layout adds visual interest',
        '3-6 images prevent overcrowding'
      ],
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300&h=533&fit=crop&auto=format'
    },
    {
      platform: 'YouTube Thumbnails',
      ratio: '16:9',
      icon: 'Youtube',
      color: 'from-red-500 to-red-600',
      tips: [
        'Use 16:9 (widescreen) ratio',
        'High contrast images grab attention',
        '2-4 images maximum for clarity',
        'Export at 2x or higher (1920×1080+)'
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=533&h=300&fit=crop&auto=format'
    },
    {
      platform: 'Presentations',
      ratio: '16:9',
      icon: 'Presentation',
      color: 'from-blue-500 to-cyan-500',
      tips: [
        'Use 16:9 for standard slides',
        'Grid layout for organized look',
        'Consistent spacing looks professional',
        'PNG format preserves quality'
      ],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=533&h=300&fit=crop&auto=format'
    },
    {
      platform: 'Pinterest',
      ratio: '2:3',
      icon: 'Pin',
      color: 'from-red-600 to-red-700',
      tips: [
        'Use 2:3 or taller vertical ratios',
        'Masonry layout matches Pinterest style',
        'Bright, colorful images perform best',
        'Include 5-8 images for visual richness'
      ],
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=450&fit=crop&auto=format'
    },
    {
      platform: 'Print & Posters',
      ratio: '4:3 or 3:2',
      icon: 'Printer',
      color: 'from-slate-600 to-slate-700',
      tips: [
        'Use standard print ratios (4:3, 3:2)',
        'Export at 4x for highest quality',
        'PNG format recommended',
        'Use generous spacing for framing'
      ],
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&auto=format'
    },
  ];

  const tutorials = [
    {
      title: 'Getting Started',
      description: 'Learn the basics of creating your first collage in under 2 minutes.',
      duration: '2 min',
      steps: [
        'Navigate to the Studio page',
        'Drag and drop your images into the upload zone',
        'Watch the auto-layout arrange your photos',
        'Adjust settings if needed',
        'Click Export to download'
      ],
      icon: 'Play',
      color: 'from-emerald-500 to-teal-500',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format'
    },
    {
      title: 'Mastering Layouts',
      description: 'Understand when to use Grid vs Masonry layouts for best results.',
      duration: '3 min',
      steps: [
        'Grid: Best for uniform images of similar sizes',
        'Masonry: Best for varied image dimensions',
        'Auto: Let AI decide the optimal layout',
        'Adjust column count in Grid mode',
        'Preview changes in real-time'
      ],
      icon: 'LayoutGrid',
      color: 'from-indigo-500 to-purple-500',
      image: 'https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=600&h=400&fit=crop&auto=format'
    },
    {
      title: 'Perfect Spacing',
      description: 'Fine-tune gaps and corners for a polished, professional look.',
      duration: '2 min',
      steps: [
        'Use the Spacing slider (0-32px)',
        '0px creates a seamless mosaic',
        '8-12px is ideal for most uses',
        'Corner radius softens edges',
        'Match spacing to your brand style'
      ],
      icon: 'Space',
      color: 'from-cyan-500 to-blue-500',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop&auto=format'
    },
    {
      title: 'Export Like a Pro',
      description: 'Choose the right format and resolution for your needs.',
      duration: '2 min',
      steps: [
        'PNG: Best quality, larger files',
        'JPEG: Good quality, smaller files',
        'WebP: Best balance of both',
        '2x scale for social media',
        '4x scale for printing'
      ],
      icon: 'Download',
      color: 'from-amber-500 to-orange-500',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&auto=format'
    },
  ];

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    // TODO: connect API endpoint for feedback submission
    console.log('Feedback submitted:', feedbackForm);
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setFeedbackForm({ name: '', email: '', message: '', type: 'feedback' });
    }, 3000);
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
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
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                <Icon name="BookOpen" className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Help Center
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                How Can We{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Help You?
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                Find answers to common questions, learn best practices, and master the art of creating beautiful collages.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Icon name="MessageCircleQuestion" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
                <p className="text-slate-600 dark:text-slate-400">Quick answers to common questions</p>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setOpenFaqIndex(0);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon name={category.icon} className="w-4 h-4" />
                  {category.label}
                </button>
              ))}
            </div>

            {/* FAQ Accordion */}
            <div className="max-w-3xl space-y-3">
              {faqs[activeCategory]?.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-white/40 dark:hover:bg-slate-800/60 transition-colors duration-300"
                  >
                    <span className="text-lg font-semibold text-slate-900 dark:text-white pr-4">
                      {faq.question}
                    </span>
                    <Icon
                      name={openFaqIndex === index ? 'ChevronUp' : 'ChevronDown'}
                      className={`w-5 h-5 text-indigo-500 flex-shrink-0 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openFaqIndex === index && (
                    <div className="px-5 pb-5">
                      <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent mb-4" />
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Best Practices Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <Icon name="Target" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Best Practices by Platform</h2>
                <p className="text-slate-600 dark:text-slate-400">Optimize your collages for each platform</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bestPractices.map((practice, index) => (
                <div
                  key={index}
                  className="group rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                >
                  {/* Image Header */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={practice.image}
                      alt={practice.platform}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://placehold.co/400x200/1a1a2e/eaeaea?text=${encodeURIComponent(practice.platform)}`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${practice.color} flex items-center justify-center shadow-lg`}>
                          <Icon name={practice.icon} className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{practice.platform}</h3>
                          <span className="text-xs text-white/70 font-medium">{practice.ratio}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="p-5">
                    <ul className="space-y-2">
                      {practice.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <Icon name="Check" className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tutorials Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Icon name="GraduationCap" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Quick Tutorials</h2>
                <p className="text-slate-600 dark:text-slate-400">Step-by-step guides to master CollageCraft</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {tutorials.map((tutorial, index) => (
                <div
                  key={index}
                  className="group rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500"
                >
                  <div className="md:flex">
                    {/* Image */}
                    <div className="relative md:w-48 h-48 md:h-auto overflow-hidden flex-shrink-0">
                      <img
                        src={tutorial.image}
                        alt={tutorial.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://placehold.co/400x300/1a1a2e/eaeaea?text=${encodeURIComponent(tutorial.title)}`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 to-transparent" />
                      <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${tutorial.color} flex items-center justify-center shadow-lg`}>
                        <Icon name={tutorial.icon} className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-xs text-white font-medium">
                        {tutorial.duration}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        {tutorial.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                        {tutorial.description}
                      </p>
                      <ol className="space-y-1.5">
                        {tutorial.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <span className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                              {stepIndex + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/Feedback CTA Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Feedback Form */}
              <div className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Icon name="MessageSquare" className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Send Feedback</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">We'd love to hear from you</p>
                  </div>
                </div>

                {feedbackSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                      <Icon name="CheckCircle" className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Thank You!</h4>
                    <p className="text-slate-600 dark:text-slate-400">Your feedback has been submitted successfully.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Name</label>
                        <input
                          type="text"
                          value={feedbackForm.name}
                          onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                          required
                          className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
                        <input
                          type="email"
                          value={feedbackForm.email}
                          onChange={(e) => setFeedbackForm({ ...feedbackForm, email: e.target.value })}
                          required
                          className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Type</label>
                      <select
                        value={feedbackForm.type}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, type: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                      >
                        <option value="feedback">General Feedback</option>
                        <option value="bug">Bug Report</option>
                        <option value="feature">Feature Request</option>
                        <option value="question">Question</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Message</label>
                      <textarea
                        value={feedbackForm.message}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, message: e.target.value })}
                        required
                        rows={4}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 resize-none"
                        placeholder="Tell us what's on your mind..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                    >
                      <Icon name="Send" className="w-5 h-5" />
                      Send Feedback
                    </button>
                  </form>
                )}
              </div>

              {/* Other Contact Options */}
              <div className="space-y-6">
                {/* GitHub */}
                <a
                  href="https://github.com/collagecraft/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 dark:bg-white flex items-center justify-center shadow-lg">
                      <Icon name="Github" className="w-7 h-7 text-white dark:text-slate-900" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Report an Issue</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Found a bug? Let us know on GitHub</p>
                    </div>
                    <Icon name="ArrowUpRight" className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                  </div>
                </a>

                {/* Twitter */}
                <a
                  href="https://twitter.com/collagecraft"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg">
                      <Icon name="Twitter" className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Follow Us</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Get updates and tips on Twitter</p>
                    </div>
                    <Icon name="ArrowUpRight" className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:support@collagecraft.app"
                  className="group block rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
                      <Icon name="Mail" className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Email Support</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">support@collagecraft.app</p>
                    </div>
                    <Icon name="ArrowUpRight" className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                  </div>
                </a>

                {/* Studio CTA */}
                <div className="rounded-2xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 dark:from-indigo-500/5 dark:to-cyan-500/5 backdrop-blur-xl border border-indigo-200/30 dark:border-indigo-700/20 p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Ready to Create?</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    Put what you've learned into practice and create your first collage!
                  </p>
                  <Link
                    to="/studio"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <Icon name="Sparkles" className="w-5 h-5" />
                    Open Studio
                    <Icon name="ArrowRight" className="w-5 h-5" />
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

export default Help;