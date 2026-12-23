import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppLink } from '../lib/validation';

export const WhatsAppButton: React.FC = () => {
  const { settings } = useSiteData();
  const href = buildWhatsAppLink(
    settings.whatsapp,
    'Bonjour, je souhaiterais prendre rendez-vous ou poser une question sur vos accompagnements nutritionnels.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter le cabinet sur WhatsApp"
      title="Écrire sur WhatsApp"
      className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#24543B] text-white shadow-lg flex items-center justify-center hover:bg-[#438B62] hover:scale-105 transition-transform"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
    </a>
  );
};
