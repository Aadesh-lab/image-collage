import { Link } from 'react-router-dom';
import Icon from './Icon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'Studio', path: '/studio' },
        { name: 'Presets', path: '/presets' },
        { name: 'Templates', path: '/templates' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', path: '/docs' },
        { name: 'Tutorials', path: '/tutorials' },
        { name: 'Blog', path: '/blog' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'Privacy', path: '/privacy' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: 'Twitter', href: 'https://twitter.com' },
    { name: 'GitHub', icon: 'Github', href: 'https://github.com' },
    { name: 'Instagram', icon: 'Instagram', href: 'https://instagram.com' },
  ];

  return (
    <footer className="relative mt-auto">
      {/* Gradient Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="backdrop-blur-xl bg-white/5 dark:bg-slate-900/30 border-t border-white/10 dark:border-slate-800/30">
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link to="/" className="flex items-center gap-2 group mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Icon name="LayoutGrid" className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  CollageCraft
                </span>
              </Link>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
                Create stunning photo collages with intelligent auto-layout, perfect spacing, and smart cropping.
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/10 dark:bg-slate-800/30 hover:bg-indigo-500/20 border border-white/20 dark:border-slate-700/30 flex items-center justify-center transition-all duration-300 group"
                    aria-label={social.name}
                  >
                    <Icon
                      name={social.icon}
                      className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-indigo-500 transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
                  {column.title}
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 dark:border-slate-800/30 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-500">
              © {currentYear} CollageCraft. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/terms"
                className="text-sm text-slate-500 hover:text-indigo-500 transition-colors"
              >
                Terms
              </Link>
              <Link
                to="/privacy"
                className="text-sm text-slate-500 hover:text-indigo-500 transition-colors"
              >
                Privacy
              </Link>
              <Link
                to="/cookies"
                className="text-sm text-slate-500 hover:text-indigo-500 transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;