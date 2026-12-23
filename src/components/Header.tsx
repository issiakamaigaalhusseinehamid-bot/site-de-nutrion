import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const DESKTOP_LINKS = [
  { to: '/a-propos', label: 'À propos' },
  { to: '/services', label: 'Services' },
  { to: '/conseils', label: 'Conseils' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/contact', label: 'Contact' },
];

const MOBILE_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/services', label: 'Nos services' },
  { to: '/conseils', label: 'Conseils nutritionnels' },
  { to: '/programmes', label: 'Programmes alimentaires' },
  { to: '/rendez-vous', label: 'Prendre rendez-vous' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin', label: 'Espace admin' },
];

export const Header: React.FC = () => {
  const { settings } = useSiteData();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#24543B]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        <Link
          to="/"
          className="font-display text-lg md:text-xl font-semibold tracking-tight text-[#24543B] whitespace-nowrap shrink-0 hover:text-[#438B62] transition-colors"
        >
          {settings.cabinetName}
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7"
        >
          {DESKTOP_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                  isActive
                    ? 'text-[#24543B] after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#438B62]'
                    : 'text-[#4D5C54] hover:text-[#24543B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/rendez-vous"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#24543B] rounded-lg hover:bg-[#438B62] transition-colors whitespace-nowrap shrink-0"
          >
            Rendez-vous
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#24543B] hover:bg-[#F6F4EC] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-[#24543B]/10 bg-white"
        >
          <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
            {MOBILE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F6F4EC] text-[#24543B]'
                      : 'text-[#4D5C54] hover:bg-[#F6F4EC]/70 hover:text-[#24543B]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
