import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Terms = () => {
  const [activeSection, setActiveSection] = useState('usage-rights');

  const lastUpdated = 'January 15, 2024';
  const effectiveDate = 'January 15, 2024';

  const sections = [
    { id: 'usage-rights', label: 'Usage Rights', icon: 'FileCheck' },
    { id: 'content-ownership', label: 'Content Ownership', icon: 'Shield' },
    { id: 'limitations', label: 'Limitations', icon: 'AlertTriangle' },
    { id: 'governing-law', label: 'Governing Law', icon: 'Scale' },
  ];

  const usageRightsContent = [
    {
      title: 'Acceptable Use',
      icon: 'CheckCircle',
      items: [
        'Use CollageCraft for personal, non-commercial purposes',
        'Create collages using images you own or have rights to use',
        'Share your created collages on social media and personal websites',
        'Use the service for educational and portfolio purposes',
        'Access the service from any device with a modern web browser',
      ],
    },
    {
      title: 'Prohibited Activities',
      icon: 'XCircle',
      items: [
        'Upload content that infringes on intellectual property rights',
        'Use the service to create illegal, harmful, or offensive content',
        'Attempt to reverse engineer, hack, or exploit the service',
        'Use automated tools to scrape or overload our servers',
        'Redistribute or resell access to the service',
        'Upload malware, viruses, or malicious code',
      ],
    },
    {
      title: 'Account Responsibilities',
      icon: 'User',
      items: [
        'Maintain the confidentiality of your session data',
        'Notify us of any unauthorized use or security breaches',
        'Ensure all uploaded content complies with applicable laws',
        'Accept responsibility for all activity under your session',
      ],
    },
  ];

  const contentOwnershipContent = [
    {
      title: 'Your Content',
      description: 'You retain full ownership of all images and content you upload to CollageCraft. We do not claim any ownership rights over your original content.',
      points: [
        'All uploaded images remain your exclusive property',
        'You grant us a limited license to process your images solely for collage creation',
        'This license terminates when your session expires or you delete your content',
        'We will never sell, share, or use your images for any other purpose',
      ],
    },
    {
      title: 'Created Collages',
      description: 'The collages you create using CollageCraft are yours to use as you see fit, subject to the rights of the original image owners.',
      points: [
        'You own the arrangement and creative composition of your collages',
        'Ensure you have rights to all images included in your collages',
        'You may use collages for personal and commercial purposes',
        'Attribution to CollageCraft is appreciated but not required',
      ],
    },
    {
      title: 'Our Intellectual Property',
      description: 'The CollageCraft service, including its design, code, and branding, remains our intellectual property.',
      points: [
        'The CollageCraft name, logo, and brand elements are our trademarks',
        'Our software, algorithms, and user interface are protected by copyright',
        'You may not copy, modify, or distribute our service components',
        'Feedback and suggestions you provide may be used to improve our service',
      ],
    },
  ];

  const limitationsContent = [
    {
      title: 'Service Availability',
      icon: 'Server',
      content: 'CollageCraft is provided "as is" without warranties of any kind. We strive for high availability but cannot guarantee uninterrupted service.',
      details: [
        'We may perform maintenance that temporarily affects availability',
        'We reserve the right to modify or discontinue features',
        'Service interruptions may occur due to factors beyond our control',
      ],
    },
    {
      title: 'Liability Limitations',
      icon: 'ShieldOff',
      content: 'To the maximum extent permitted by law, CollageCraft shall not be liable for any indirect, incidental, or consequential damages.',
      details: [
        'We are not liable for loss of data or content',
        'We are not responsible for third-party content or links',
        'Our total liability is limited to the amount you paid for the service (if any)',
      ],
    },
    {
      title: 'Content Limitations',
      icon: 'FileX',
      content: 'There are certain limitations on the content you can upload and the collages you can create.',
      details: [
        'Maximum file size: 25MB per image',
        'Maximum images per session: 50',
        'Supported formats: PNG, JPEG, WebP',
        'Content must comply with our acceptable use policy',
      ],
    },
    {
      title: 'Indemnification',
      icon: 'Shield',
      content: 'You agree to indemnify and hold harmless CollageCraft from any claims arising from your use of the service.',
      details: [
        'You are responsible for content you upload',
        'You will defend us against claims related to your content',
        'This includes legal fees and damages',
      ],
    },
  ];

  const governingLawContent = {
    jurisdiction: {
      title: 'Jurisdiction',
      icon: 'MapPin',
      content: 'These Terms of Service shall be governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law provisions.',
    },
    disputes: {
      title: 'Dispute Resolution',
      icon: 'MessageSquare',
      content: 'Any disputes arising from these terms or your use of CollageCraft shall be resolved through the following process:',
      steps: [
        {
          step: '1',
          title: 'Informal Resolution',
          description: 'Contact us first at legal@collagecraft.app to attempt informal resolution',
        },
        {
          step: '2',
          title: 'Mediation',
          description: 'If informal resolution fails, parties agree to attempt mediation',
        },
        {
          step: '3',
          title: 'Arbitration',
          description: 'Binding arbitration in Delaware under AAA Commercial Rules',
        },
      ],
    },
    classAction: {
      title: 'Class Action Waiver',
      icon: 'Users',
      content: 'You agree to resolve disputes individually and waive your right to participate in class action lawsuits or class-wide arbitration.',
    },
    severability: {
      title: 'Severability',
      icon: 'Scissors',
      content: 'If any provision of these terms is found to be unenforceable, the remaining provisions will continue in full force and effect.',
    },
    modifications: {
      title: 'Modifications to Terms',
      icon: 'Edit',
      content: 'We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms. We will notify users of material changes via the service interface.',
    },
  };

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
                <Icon name="FileText" className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Legal Agreement
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                Terms of{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Service
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Please read these terms carefully before using CollageCraft. By using our service, you agree to be bound by these terms.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Icon name="Calendar" className="w-4 h-4" />
                  Effective: {effectiveDate}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-400" />
                <span className="flex items-center gap-1.5">
                  <Icon name="RefreshCw" className="w-4 h-4" />
                  Updated: {lastUpdated}
                </span>
              </div>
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

        {/* Usage Rights Section */}
        <section id="usage-rights" className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <Icon name="FileCheck" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Usage Rights</h2>
                  <p className="text-slate-600 dark:text-slate-400">What you can and cannot do</p>
                </div>
              </div>

              <div className="space-y-6">
                {usageRightsContent.map((block, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        block.title === 'Prohibited Activities'
                          ? 'bg-red-500/20'
                          : 'bg-emerald-500/20'
                      }`}>
                        <Icon
                          name={block.icon}
                          className={`w-5 h-5 ${
                            block.title === 'Prohibited Activities'
                              ? 'text-red-500'
                              : 'text-emerald-500'
                          }`}
                        />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {block.title}
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <Icon
                            name={block.title === 'Prohibited Activities' ? 'X' : 'Check'}
                            className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                              block.title === 'Prohibited Activities'
                                ? 'text-red-500'
                                : 'text-emerald-500'
                            }`}
                          />
                          <span className="text-slate-600 dark:text-slate-400">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Content Ownership Section */}
        <section id="content-ownership" className="py-16 md:py-20 bg-slate-50/50 dark:bg-slate-900/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Icon name="Shield" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Content Ownership</h2>
                  <p className="text-slate-600 dark:text-slate-400">Who owns what</p>
                </div>
              </div>

              <div className="space-y-6">
                {contentOwnershipContent.map((block, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg"
                  >
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                      {block.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {block.description}
                    </p>
                    <div className="p-4 rounded-xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-200/30 dark:border-indigo-700/20">
                      <ul className="space-y-2">
                        {block.points.map((point, pointIndex) => (
                          <li key={pointIndex} className="flex items-start gap-2 text-sm">
                            <Icon name="ChevronRight" className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700 dark:text-slate-300">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* Visual representation */}
              <div className="mt-8 relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=400&fit=crop&auto=format"
                  alt="Legal documents and ownership"
                  className="w-full h-48 md:h-64 object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/1200x400/1a1a2e/eaeaea?text=Content+Ownership';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 via-indigo-900/70 to-transparent flex items-center">
                  <div className="p-6 md:p-8 max-w-lg">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      Your Content, Your Rights
                    </h3>
                    <p className="text-white/80 text-sm md:text-base">
                      We believe in respecting creator ownership. Your uploaded images and created collages always remain yours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Limitations Section */}
        <section id="limitations" className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <Icon name="AlertTriangle" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Limitations</h2>
                  <p className="text-slate-600 dark:text-slate-400">Service boundaries and liability</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {limitationsContent.map((block, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4">
                      <Icon name={block.icon} className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {block.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      {block.content}
                    </p>
                    <ul className="space-y-2">
                      {block.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                          <Icon name="Minus" className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Important Notice */}
              <div className="mt-8 p-6 rounded-2xl bg-amber-500/10 border border-amber-200/30 dark:border-amber-700/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="AlertCircle" className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Important Notice</h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      The limitations outlined above are designed to protect both you and CollageCraft. We recommend reviewing these carefully. If you have questions about any limitation, please contact us at legal@collagecraft.app before using the service.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Governing Law Section */}
        <section id="governing-law" className="py-16 md:py-20 bg-slate-50/50 dark:bg-slate-900/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center shadow-lg shadow-slate-500/30">
                  <Icon name="Scale" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Governing Law</h2>
                  <p className="text-slate-600 dark:text-slate-400">Jurisdiction and dispute resolution</p>
                </div>
              </div>

              {/* Jurisdiction */}
              <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon name={governingLawContent.jurisdiction.icon} className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {governingLawContent.jurisdiction.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {governingLawContent.jurisdiction.content}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dispute Resolution Process */}
              <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Icon name={governingLawContent.disputes.icon} className="w-5 h-5 text-indigo-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {governingLawContent.disputes.title}
                  </h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {governingLawContent.disputes.content}
                </p>
                <div className="relative">
                  <div className="absolute top-6 left-6 bottom-6 w-0.5 bg-gradient-to-b from-indigo-500 via-cyan-500 to-emerald-500" />
                  <div className="space-y-6">
                    {governingLawContent.disputes.steps.map((step, index) => (
                      <div key={index} className="flex items-start gap-4 pl-4">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 z-10">
                          {step.step}
                        </div>
                        <div className="pt-1">
                          <h4 className="font-semibold text-slate-900 dark:text-white">{step.title}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Other Terms Grid */}
              <div className="grid md:grid-cols-3 gap-4">
                {[governingLawContent.classAction, governingLawContent.severability, governingLawContent.modifications].map((item, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30"
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-500/10 flex items-center justify-center mb-3">
                      <Icon name={item.icon} className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-center">
                <Icon name="HelpCircle" className="w-12 h-12 text-white/80 mx-auto mb-4" />
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Questions About These Terms?
                </h3>
                <p className="text-white/80 mb-6 max-w-lg mx-auto">
                  If you have any questions about these Terms of Service, please don't hesitate to contact our legal team.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="mailto:legal@collagecraft.app"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-xl text-indigo-600 font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <Icon name="Mail" className="w-5 h-5" />
                    Contact Legal Team
                  </a>
                  <Link
                    to="/privacy"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white font-medium hover:bg-white/30 transition-all duration-300"
                  >
                    <Icon name="Shield" className="w-5 h-5" />
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Acceptance Notice */}
        <section className="py-8">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start gap-4">
                  <Icon name="Info" className="w-6 h-6 text-slate-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Acceptance of Terms</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      By using CollageCraft, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.
                    </p>
                  </div>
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

export default Terms;