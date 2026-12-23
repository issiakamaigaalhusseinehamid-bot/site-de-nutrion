import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppLink } from '../lib/validation';

export const Footer: React.FC = () => {
  const { settings } = useSiteData();
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'Bonjour, je souhaite obtenir des informations sur vos consultations de nutrition.'
  );

  return (
    <footer className="bg-[#24543B] text-[#F6F4EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Link
              to="/"
              className="font-display text-xl font-semibold text-white tracking-tight"
            >
              {settings.cabinetName}
            </Link>
            <p className="mt-3 text-sm text-[#DCE8DF] leading-relaxed">
              {settings.tagline}
            </p>
            <p className="mt-4 text-xs text-[#C6D8CC] leading-relaxed">
              Accompagnement personnalisé fondé sur l’écoute, les preuves
              scientifiques et le plaisir de manger.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCE8DF]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="hover:text-white transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Nos services
                </Link>
              </li>
              <li>
                <Link to="/conseils" className="hover:text-white transition-colors">
                  Conseils nutritionnels
                </Link>
              </li>
              <li>
                <Link to="/programmes" className="hover:text-white transition-colors">
                  Programmes alimentaires
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Coordonnées
            </h3>
            <ul className="space-y-3 text-sm text-[#DCE8DF]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#EBA45B]" aria-hidden="true" />
                <span>
                  {settings.address}, {settings.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#EBA45B]" aria-hidden="true" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#EBA45B]" aria-hidden="true" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#EBA45B]" aria-hidden="true" />
                <div>
                  <div>{settings.hoursWeek}</div>
                  <div>{settings.hoursSaturday}</div>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Échanger avec le cabinet
            </h3>
            <p className="text-sm text-[#DCE8DF] mb-5 leading-relaxed">
              Réservez votre première consultation en cabinet, en visioconférence
              ou par téléphone.
            </p>
            <Link
              to="/rendez-vous"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#EBA45B] text-[#1B3F2C] text-sm font-semibold rounded-lg hover:bg-[#f0b474] transition-colors whitespace-nowrap"
            >
              Prendre rendez-vous
            </Link>
            <div className="mt-6 flex items-center gap-4 text-sm text-[#DCE8DF]">
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#C6D8CC]">
          <p>
            Les conseils nutritionnels proposés ne remplacent pas un diagnostic
            ni un suivi médical lorsque celui-ci est nécessaire.
          </p>
          <div className="flex items-center gap-4 shrink-0 whitespace-nowrap">
            <span>© {new Date().getFullYear()} {settings.cabinetName}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <Link to="/admin" className="hover:text-white transition-colors">
              Espace admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
