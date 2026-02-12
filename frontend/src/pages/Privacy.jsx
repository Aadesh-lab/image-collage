import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Privacy = () => {
  const [activeSection, setActiveSection] = useState('data-retention');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const lastUpdated = 'January 15, 2024';

  const sections = [
    { id: 'data-retention', label: 'Data Retention', icon: 'Clock' },
    { id: 'file-storage', label: 'File Storage', icon: 'HardDrive' },
    { id: 'cookies-sessions', label: 'Cookies & Sessions', icon: 'Cookie' },
    { id: 'contact', label: 'Contact', icon: 'Mail' },
  ];

  const dataRetentionInfo = [
    {
      title: 'Temporary Upload Sessions',
      icon: 'Upload',
      description: 'When you upload images to CollageCraft, they are stored in temporary sessions tied to your browser.',
      details: [
        'Sessions are created automatically when you first upload an image',
        'Each session is identified by a unique, anonymous session ID',
        'No personal information is required or collected',
        'Sessions are isolated and cannot be accessed by other users',
      ],
    },
    {
      title: 'Retention Period',
      icon: 'Timer',
      description: 'Your uploaded images are automatically deleted after a short retention period.',
      details: [
        'Default retention: 24 hours after last activity',
        'Extended retention for active sessions: up to 72 hours',
        'Exported collages are not stored on our servers',
        'You can manually delete your session at any time',
      ],
    },
    {
      title: 'Optional Early Deletion',
      icon: 'Trash2',
      description: 'You have full control over your data and can delete it before the automatic retention period.',
      details: [
        'Click "Clear All" in the Studio to delete all uploaded images',
        'Individual images can be removed by clicking the X button',
        'Closing your browser does not immediately delete your session',
        'Use the "Delete Session" option for immediate complete removal',
      ],
    },
  ];

  const fileStorageInfo = [
    {
      title: 'Storage Provider',
      icon: 'Cloud',
      content: 'We use Amazon Web Services (AWS) S3-compatible storage infrastructure for temporary file storage. Our storage is hosted in secure data centers with industry-leading physical and network security measures.',
      badges: ['AWS S3', 'SOC 2 Compliant', 'ISO 27001'],
    },
    {
      title: 'Encryption at Rest',
      icon: 'Lock',
      content: 'All uploaded images are encrypted at rest using AES-256 encryption. This ensures that even if storage media were compromised, your images would remain unreadable without the encryption keys.',
      badges: ['AES-256', 'Server-Side Encryption', 'Managed Keys'],
    },
    {
      title: 'Encryption in Transit',
      icon: 'Shield',
      content: 'All data transmitted between your browser and our servers is encrypted using TLS 1.3. This protects your images during upload and prevents interception by third parties.',
      badges: ['TLS 1.3', 'HTTPS Only', 'HSTS Enabled'],
    },
    {
      title: 'Access Controls',
      icon: 'KeyRound',
      content: 'Access to stored files is strictly limited. Only your browser session can access your uploaded images. Our internal systems use role-based access controls with audit logging.',
      badges: ['Session-Based Access', 'RBAC', 'Audit Logs'],
    },
  ];

  const cookiesInfo = [
    {
      name: 'Session Cookie',
      purpose: 'Maintains your upload session and allows you to return to your work',
      duration: '72 hours',
      type: 'Essential',
      icon: 'Cookie',
    },
    {
      name: 'Theme Preference',
      purpose: 'Remembers your light/dark mode preference',
      duration: '1 year',
      type: 'Functional',
      icon: 'Sun',
    },
    {
      name: 'Analytics (Optional)',
      purpose: 'Helps us understand how users interact with the app to improve it',
      duration: '30 days',
      type: 'Analytics',
      icon: 'BarChart3',
    },
  ];

  const faqs = [
    {
      question: 'Are my photos shared with third parties?',
      answer: 'No. Your photos are never shared with, sold to, or accessed by any third parties. They are only used to generate your collage and are automatically deleted after the retention period.',
    },
    {
      question: 'Can CollageCraft staff see my photos?',
      answer: 'Our staff does not have routine access to user uploads. Access is only possible in extremely rare cases for technical support purposes, and only with explicit user consent and proper authorization.',
    },
    {
      question: 'What happens if I close my browser?',
      answer: 'Your session remains active for the retention period (24-72 hours). If you return using the same browser, you may be able to access your previous session. After the retention period, all data is permanently deleted.',
    },
    {
      question: 'Do you use my photos to train AI models?',
      answer: 'Absolutely not. Your photos are never used for AI training, machine learning, or any purpose other than creating your requested collage.',
    },
    {
      question: 'How can I request deletion of my data?',
      answer: 'You can delete your data instantly using the "Clear All" button in the Studio. For complete session deletion, contact us at privacy@collagecraft.app with your session ID (found in your browser cookies).',
    },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      <main className="pt-28 pb-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden pb-12">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-800/30 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 mb-6">
                <Icon name="Shield" className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Your Privacy Matters
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                Privacy{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Policy
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                We believe in complete transparency about how we handle your data. This policy explains our practices for upload sessions, file storage, and data protection.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500">
                Last updated: {lastUpdated}
              </p>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="sticky top-20 z-40 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-y border-slate-200/50 dark:border-slate-800/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeSection === section.id
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon name={section.icon} className="w-4 h-4" />
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Data Retention Section */}
        <section id="data-retention" className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Icon name="Clock" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Data Retention</h2>
                  <p className="text-slate-600 dark:text-slate-400">How long we keep your data</p>
                </div>
              </div>

              <div className="space-y-6">
                {dataRetentionInfo.map((item, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                        <Icon name={item.icon} className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">
                          {item.description}
                        </p>
                        <ul className="space-y-2">
                          {item.details.map((detail, dIndex) => (
                            <li key={dIndex} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                              <Icon name="Check" className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Visual Timeline */}
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 dark:from-indigo-500/5 dark:to-cyan-500/5 border border-indigo-200/30 dark:border-indigo-700/20">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Icon name="Calendar" className="w-5 h-5 text-indigo-500" />
                  Data Lifecycle Timeline
                </h4>
                <div className="relative">
                  <div className="absolute top-6 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 rounded-full" />
                  <div className="flex justify-between relative">
                    {[
                      { time: '0h', label: 'Upload', icon: 'Upload' },
                      { time: '24h', label: 'Standard Retention', icon: 'Clock' },
                      { time: '72h', label: 'Extended (Active)', icon: 'Timer' },
                      { time: 'End', label: 'Auto-Delete', icon: 'Trash2' },
                    ].map((step, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 border-4 border-indigo-500 flex items-center justify-center z-10">
                          <Icon name={step.icon} className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <span className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{step.time}</span>
                        <span className="text-xs text-slate-500 text-center max-w-[80px]">{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* File Storage Section */}
        <section id="file-storage" className="py-16 md:py-20 bg-slate-50/50 dark:bg-slate-900/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <Icon name="HardDrive" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">File Storage & Security</h2>
                  <p className="text-slate-600 dark:text-slate-400">How we protect your files</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {fileStorageInfo.map((item, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-4">
                      <Icon name={item.icon} className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      {item.content}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.badges.map((badge, bIndex) => (
                        <span
                          key={bIndex}
                          className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Security Illustration */}
              <div className="mt-8 relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=400&fit=crop&auto=format"
                  alt="Data security visualization"
                  className="w-full h-48 md:h-64 object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/1200x400/1a1a2e/eaeaea?text=Security';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent flex items-center">
                  <div className="p-6 md:p-8 max-w-lg">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      Enterprise-Grade Security
                    </h3>
                    <p className="text-white/80 text-sm md:text-base">
                      Your images are protected with the same security standards used by leading financial institutions and healthcare providers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cookies & Sessions Section */}
        <section id="cookies-sessions" className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <Icon name="Cookie" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Cookies & Sessions</h2>
                  <p className="text-slate-600 dark:text-slate-400">How we use browser storage</p>
                </div>
              </div>

              {/* Cookies Table */}
              <div className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg overflow-hidden mb-8">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-100/80 dark:bg-slate-700/50">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Cookie</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Purpose</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Duration</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Type</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
                      {cookiesInfo.map((cookie, index) => (
                        <tr key={index} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Icon name={cookie.icon} className="w-4 h-4 text-amber-500" />
                              <span className="font-medium text-slate-900 dark:text-white">{cookie.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                            {cookie.purpose}
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                            {cookie.duration}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                              cookie.type === 'Essential'
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                : cookie.type === 'Functional'
                                ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                                : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                            }`}>
                              {cookie.type}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Session Headers Info */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 dark:from-amber-500/5 dark:to-orange-500/5 border border-amber-200/30 dark:border-amber-700/20">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Icon name="FileCode" className="w-5 h-5 text-amber-500" />
                  Session Headers
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  In addition to cookies, we use HTTP headers to manage your session securely:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { header: 'X-Session-ID', desc: 'Unique identifier for your upload session' },
                    { header: 'X-CSRF-Token', desc: 'Protection against cross-site request forgery' },
                    { header: 'Authorization', desc: 'Bearer token for authenticated API requests' },
                    { header: 'Content-Security-Policy', desc: 'Prevents XSS and injection attacks' },
                  ].map((item, index) => (
                    <div key={index} className="p-3 rounded-xl bg-white/50 dark:bg-slate-800/30">
                      <code className="text-sm font-mono text-amber-600 dark:text-amber-400">{item.header}</code>
                      <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Icon name="MessageCircleQuestion" className="w-5 h-5 text-indigo-500" />
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 overflow-hidden"
                    >
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-white/40 dark:hover:bg-slate-800/60 transition-colors"
                      >
                        <span className="font-medium text-slate-900 dark:text-white pr-4">
                          {faq.question}
                        </span>
                        <Icon
                          name={expandedFaq === index ? 'ChevronUp' : 'ChevronDown'}
                          className="w-5 h-5 text-indigo-500 flex-shrink-0"
                        />
                      </button>
                      {expandedFaq === index && (
                        <div className="px-4 pb-4">
                          <div className="h-px bg-slate-200 dark:bg-slate-700 mb-3" />
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-20 bg-slate-50/50 dark:bg-slate-900/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Icon name="Mail" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Contact Us</h2>
                  <p className="text-slate-600 dark:text-slate-400">Questions about privacy</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4">
                    <Icon name="Mail" className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Privacy Inquiries</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    For questions about how we handle your data, data deletion requests, or privacy concerns.
                  </p>
                  <a
                    href="mailto:privacy@collagecraft.app"
                    className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
                  >
                    privacy@collagecraft.app
                    <Icon name="ArrowUpRight" className="w-4 h-4" />
                  </a>
                </div>

                <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4">
                    <Icon name="ShieldCheck" className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Security Reports</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    Found a security vulnerability? Please report it responsibly to our security team.
                  </p>
                  <a
                    href="mailto:security@collagecraft.app"
                    className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
                  >
                    security@collagecraft.app
                    <Icon name="ArrowUpRight" className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Your Privacy is Our Priority
                </h3>
                <p className="text-white/80 mb-6 max-w-lg mx-auto">
                  We're committed to protecting your data. Start creating beautiful collages with peace of mind.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/studio"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-xl text-indigo-600 font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <Icon name="Sparkles" className="w-5 h-5" />
                    Start Creating
                  </Link>
                  <Link
                    to="/help"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white font-medium hover:bg-white/30 transition-all duration-300"
                  >
                    <Icon name="BookOpen" className="w-5 h-5" />
                    Learn More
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

export default Privacy;