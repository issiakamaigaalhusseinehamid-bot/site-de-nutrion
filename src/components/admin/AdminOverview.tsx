import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Database } from 'lucide-react';
import type {
  Appointment,
  Article,
  ContactMessage,
  ServiceItem,
  Testimonial,
} from '../../types/models';

interface AdminOverviewProps {
  appointments: Appointment[];
  messages: ContactMessage[];
  articles: Article[];
  services: ServiceItem[];
  testimonials: Testimonial[];
  isUsingFallback: boolean;
  seeding: boolean;
  onSeedDefaults: () => Promise<void>;
}

const CHART_COLORS = ['#24543B', '#438B62', '#EBA45B', '#8FA899'];

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  appointments,
  messages,
  articles,
  services,
  testimonials,
  isUsingFallback,
  seeding,
  onSeedDefaults,
}) => {
  const pendingBookings = appointments.filter((a) => a.status === 'pending').length;
  const unreadMessages = messages.filter((m) => m.status === 'new').length;
  const publishedArticles = articles.filter((a) => a.published).length;

  const statusData = [
    { name: 'En attente', value: appointments.filter((a) => a.status === 'pending').length },
    { name: 'Confirmés', value: appointments.filter((a) => a.status === 'confirmed').length },
    { name: 'Terminés', value: appointments.filter((a) => a.status === 'completed').length },
    { name: 'Annulés', value: appointments.filter((a) => a.status === 'cancelled').length },
  ];

  const typeCounts: Record<string, number> = {
    'Au cabinet': 0,
    Visioconférence: 0,
    Téléphone: 0,
  };
  appointments.forEach((a) => {
    typeCounts[a.consultationType] = (typeCounts[a.consultationType] || 0) + 1;
  });
  const typeData = Object.entries(typeCounts).map(([name, value]) => ({ name, value }));

  const categoryMap = new Map<string, number>();
  articles.forEach((a) => {
    categoryMap.set(a.category, (categoryMap.get(a.category) || 0) + 1);
  });
  const categoryData = Array.from(categoryMap.entries()).map(([name, count]) => ({
    name: name.length > 14 ? `${name.slice(0, 14)}…` : name,
    count,
  }));

  return (
    <div className="space-y-8">
      {isUsingFallback && (
        <div className="p-6 rounded-xl bg-[#F6F4EC] border border-[#24543B]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 text-[#438B62] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-semibold text-[#24543B]">
                Base de données vide
              </h3>
              <p className="text-xs text-[#4D5C54] mt-1">
                Le site affiche actuellement le contenu par défaut. Importez les
                9 services, 6 articles, 4 témoignages et coordonnées dans
                Firestore pour les modifier librement.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={seeding}
            onClick={() => void onSeedDefaults()}
            className="px-4 py-2.5 bg-[#24543B] text-white text-xs font-semibold rounded-lg hover:bg-[#438B62] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            {seeding ? 'Importation…' : 'Initialiser les données'}
          </button>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white border border-[#24543B]/10">
          <div className="text-xs text-[#58665E]">Rendez-vous reçus</div>
          <div className="mt-2 font-display text-2xl font-semibold text-[#24543B] tabular-nums">
            {appointments.length}
          </div>
          <div className="mt-1 text-xs text-[#438B62] tabular-nums">
            {pendingBookings} en attente
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white border border-[#24543B]/10">
          <div className="text-xs text-[#58665E]">Messages &amp; demandes</div>
          <div className="mt-2 font-display text-2xl font-semibold text-[#24543B] tabular-nums">
            {messages.length}
          </div>
          <div className="mt-1 text-xs text-[#438B62] tabular-nums">
            {unreadMessages} nouveaux
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white border border-[#24543B]/10">
          <div className="text-xs text-[#58665E]">Articles du blog</div>
          <div className="mt-2 font-display text-2xl font-semibold text-[#24543B] tabular-nums">
            {articles.length}
          </div>
          <div className="mt-1 text-xs text-[#58665E] tabular-nums">
            {publishedArticles} publiés
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white border border-[#24543B]/10">
          <div className="text-xs text-[#58665E]">Services &amp; avis</div>
          <div className="mt-2 font-display text-2xl font-semibold text-[#24543B] tabular-nums">
            {services.length} / {testimonials.length}
          </div>
          <div className="mt-1 text-xs text-[#58665E]">
            Prestations · Témoignages
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white border border-[#24543B]/10">
          <h3 className="font-display text-base font-semibold text-[#24543B] mb-4">
            Statut des rendez-vous
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E6" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#58665E' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#58665E' }} />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {statusData.map((_, idx) => (
                    <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white border border-[#24543B]/10">
          <h3 className="font-display text-base font-semibold text-[#24543B] mb-4">
            Format des consultations
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E6" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#58665E' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#58665E' }} />
                <Tooltip />
                <Bar dataKey="value" fill="#438B62" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {categoryData.length > 0 && (
        <div className="p-6 rounded-xl bg-white border border-[#24543B]/10">
          <h3 className="font-display text-base font-semibold text-[#24543B] mb-4">
            Répartition des articles par catégorie
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E9E6" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#58665E' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#58665E' }} />
                <Tooltip />
                <Bar dataKey="count" fill="#24543B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
