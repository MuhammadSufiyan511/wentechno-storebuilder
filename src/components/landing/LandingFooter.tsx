import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  Product: [
    { to: '/features', label: 'Features' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/themes', label: 'Themes' },
    { to: '/signup', label: 'Start Free Trial' },
  ],
  Company: [
    { to: '#', label: 'About' },
    { to: '#', label: 'Blog' },
    { to: '#', label: 'Careers' },
    { to: '#', label: 'Contact' },
  ],
  Legal: [
    { to: '#', label: 'Privacy' },
    { to: '#', label: 'Terms' },
    { to: '#', label: 'Cookies' },
  ],
};

export function LandingFooter() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold tracking-tight">StoreBuilder</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-xs">
              Your own Shopify-style e-commerce. Sign up, choose a theme, sell monthly.
            </p>
            <div className="flex flex-col gap-2 text-slate-400 text-sm">
              <a href="mailto:hello@storebuilder.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4" /> hello@storebuilder.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Pakistan
              </span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(({ to, label }) => (
                  <li key={label}>
                    <Link to={to} className="text-slate-400 text-sm hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} StoreBuilder. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-all"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
