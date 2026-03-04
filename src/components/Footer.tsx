import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Github } from 'lucide-react';
import { useI18n } from '../context/i18n';
import AfricaLogo from './AfricaLogo';

const Footer: React.FC = () => {
  const { t } = useI18n();

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <AfricaLogo size={44} />
              <div>
                <div className="font-black text-lg text-white leading-tight">
                  Africa<span className="text-green-400"> Infotech</span>
                </div>
                <div className="text-xs text-gray-500 tracking-wider">INNOVATION</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { icon: Github, href: 'https://github.com', label: 'GitHub' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 bg-gray-800 hover:bg-blue-700 rounded-lg transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">{t.footer.links}</h3>
            <ul className="space-y-3 text-sm">
              {[
                { to: '/', label: t.nav.home },
                { to: '/services', label: t.nav.services },
                { to: '/realisations', label: t.nav.portfolio },
                { to: '/equipe', label: t.nav.team },
                { to: '/about', label: t.nav.about },
                { to: '/contact', label: t.nav.contact },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="hover:text-blue-400 transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">{t.footer.services}</h3>
            <ul className="space-y-3 text-sm">
              {[
                'Développement Web & Mobile',
                'Cybersécurité',
                'Cloud & Infrastructure',
                'Réseaux & Télécom',
                'Data & IA',
                'Support IT Managé',
              ].map((service) => (
                <li key={service}>
                  <Link to="/services" className="hover:text-blue-400 transition-colors duration-200">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-green-400 mt-0.5 shrink-0" />
                <span className="text-gray-400">Dakar, Sénégal<br />Abidjan, Côte d'Ivoire</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-green-400 shrink-0" />
                <a href="tel:+221770000000" className="hover:text-blue-400 transition-colors">+221 77 000 00 00</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-green-400 shrink-0" />
                <a href="mailto:contact@africa-infotech.com" className="hover:text-blue-400 transition-colors">contact@africa-infotech.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Africa Infotech Innovation. {t.footer.rights}</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-blue-400 transition-colors">{t.footer.privacy}</Link>
            <Link to="/terms" className="hover:text-blue-400 transition-colors">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
