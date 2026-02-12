import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Icon from './Icon';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', navOrder: 1 },
    { name: 'Studio', path: '/studio', navOrder: 2 },
    { name: 'Presets', path: '/presets', navOrder: 3 },
  ];

  const sortedLinks = [...navLinks].sort((a, b) => a.navOrder - b.navOrder);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-4">
        <nav className="backdrop-blur-xl bg-white/10 dark:bg-slate-900/30 border border-white/20 dark:border-slate-700/30 rounded-2xl shadow-lg shadow-black/5">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300">
                  <Icon name="LayoutGrid" className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  CollageCraft
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-1">
                {sortedLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-white/20 dark:bg-slate-800/50 text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-white/10 dark:hover:bg-slate-800/30 hover:text-indigo-600 dark:hover:text-indigo-400'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-xl bg-white/10 dark:bg-slate-800/30 hover:bg-white/20 dark:hover:bg-slate-800/50 border border-white/20 dark:border-slate-700/30 transition-all duration-300 group"
                  aria-label="Toggle theme"
                >
                  <Icon
                    name={isDark ? 'Sun' : 'Moon'}
                    className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                  />
                </button>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/10 dark:bg-slate-800/30 hover:bg-white/20 dark:hover:bg-slate-800/50 border border-white/20 dark:border-slate-700/30 transition-all duration-300 group"
                  aria-label="GitHub"
                >
                  <Icon
                    name="Github"
                    className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                  />
                </a>
                <a
                  href="#feedback"
                  className="hidden sm:flex p-2.5 rounded-xl bg-white/10 dark:bg-slate-800/30 hover:bg-white/20 dark:hover:bg-slate-800/50 border border-white/20 dark:border-slate-700/30 transition-all duration-300 group"
                  aria-label="Feedback"
                >
                  <Icon
                    name="MessageSquare"
                    className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                  />
                </a>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2.5 rounded-xl bg-white/10 dark:bg-slate-800/30 hover:bg-white/20 dark:hover:bg-slate-800/50 border border-white/20 dark:border-slate-700/30 transition-all duration-300"
                  aria-label="Toggle menu"
                >
                  <Icon
                    name={mobileMenuOpen ? 'X' : 'Menu'}
                    className="w-5 h-5 text-slate-700 dark:text-slate-300"
                  />
                </button>
              </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden pb-4 border-t border-white/10 dark:border-slate-700/30 mt-2 pt-4">
                <div className="flex flex-col gap-1">
                  {sortedLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                          isActive
                            ? 'bg-white/20 dark:bg-slate-800/50 text-indigo-600 dark:text-indigo-400'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-white/10 dark:hover:bg-slate-800/30'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;