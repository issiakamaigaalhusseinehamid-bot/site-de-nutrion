import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquareQuote,
  RefreshCw,
  Settings,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { useSiteData } from '../context/SiteDataContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { SEOHead } from '../components/SEOHead';
import { AdminOverview } from '../components/admin/AdminOverview';
import { AdminAppointments } from '../components/admin/AdminAppointments';
import { AdminMessages } from '../components/admin/AdminMessages';
import { AdminArticles } from '../components/admin/AdminArticles';
import { AdminServices } from '../components/admin/AdminServices';
import { AdminTestimonials } from '../components/admin/AdminTestimonials';
import { AdminSettings } from '../components/admin/AdminSettings';
import type {
  Appointment,
  Article,
  ContactMessage,
  ServiceItem,
  Testimonial,
} from '../types/models';

type AdminTab =
  | 'overview'
  | 'appointments'
  | 'messages'
  | 'articles'
  | 'services'
  | 'testimonials'
  | 'settings';

const TABS: { key: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'overview', label: 'Vue d’ensemble', icon: LayoutDashboard },
  { key: 'appointments', label: 'Rendez-vous', icon: CalendarDays },
  { key: 'messages', label: 'Demandes & Messages', icon: Mail },
  { key: 'articles', label: 'Articles & Conseils', icon: FileText },
  { key: 'services', label: 'Services', icon: Stethoscope },
  { key: 'testimonials', label: 'Témoignages', icon: MessageSquareQuote },
  { key: 'settings', label: 'Coordonnées', icon: Settings },
];

export const AdminPage: React.FC = () => {
  const { user, authReady, isAdmin, authError, signInWithGoogle, logout } =
    useAuth();
  const { settings, isUsingFallback, refreshPublicData, seedDefaultContent } =
    useSiteData();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [loadingData, setLoadingData] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [seedFeedback, setSeedFeedback] = useState<string | null>(null);

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const loadAdminData = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoadingData(true);
    try {
      const [rdvSnap, msgSnap, artSnap, svcSnap, testSnap] = await Promise.all([
        getDocs(
          query(
            collection(db, 'appointments'),
            orderBy('createdAt', 'desc'),
            limit(100)
          )
        ),
        getDocs(
          query(
            collection(db, 'contactMessages'),
            orderBy('createdAt', 'desc'),
            limit(100)
          )
        ),
        getDocs(query(collection(db, 'articles'), limit(100))),
        getDocs(query(collection(db, 'services'), limit(50))),
        getDocs(query(collection(db, 'testimonials'), limit(50))),
      ]);

      setAppointments(
        rdvSnap.docs.map((d) => ({ id: d.id, ...d.data() } as Appointment))
      );
      setMessages(
        msgSnap.docs.map((d) => ({ id: d.id, ...d.data() } as ContactMessage))
      );
      setArticles(artSnap.docs.map((d) => ({ id: d.id, ...d.data() } as Article)));
      setServices(
        svcSnap.docs
          .map((d) => ({ id: d.id, ...d.data() } as ServiceItem))
          .sort((a, b) => a.order - b.order)
      );
      setTestimonials(
        testSnap.docs.map((d) => ({ id: d.id, ...d.data() } as Testimonial))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'admin-collections');
    } finally {
      setLoadingData(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (authReady && user && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, user, isAdmin, loadAdminData]);

  const handleRefreshAll = async () => {
    await Promise.all([loadAdminData(), refreshPublicData()]);
  };

  const handleSeed = async () => {
    setSeeding(true);
    setSeedFeedback(null);
    try {
      await seedDefaultContent();
      await loadAdminData();
      setSeedFeedback('Les données par défaut ont bien été importées dans Firestore.');
    } catch {
      setSeedFeedback('Erreur lors de l’importation initiale.');
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F6F4EC] flex items-center justify-center text-sm text-[#4D5C54]">
        Vérification de la session…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F6F4EC] flex flex-col items-center justify-center px-5">
        <SEOHead
          title="Espace d’administration"
          description="Connexion sécurisée au tableau de bord du cabinet Nutrition & Bien-Être."
        />
        <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-2xl border border-[#24543B]/10 text-center">
          <p className="text-xs font-medium text-[#438B62] mb-2">
            {settings.cabinetName}
          </p>
          <h1 className="font-display text-2xl font-semibold text-[#24543B]">
            Espace d’administration
          </h1>
          <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">
            Connectez-vous avec votre compte Google administrateur vérifié pour
            gérer les rendez-vous, les messages, les articles et les services du
            cabinet.
          </p>
          {authError && (
            <p className="mt-4 text-xs text-red-700 bg-red-50 px-3 py-2 rounded-lg">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="mt-6 w-full py-3 px-5 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] transition-colors"
          >
            Se connecter avec Google
          </button>
          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#58665E] hover:text-[#24543B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour au site public
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F6F4EC] flex items-center justify-center px-5">
        <SEOHead
          title="Accès restreint"
          description="Cet espace est réservé aux administrateurs habilités."
        />
        <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-[#24543B]/10 text-center">
          <ShieldAlert className="w-10 h-10 text-[#EBA45B] mx-auto mb-3" />
          <h1 className="font-display text-xl font-semibold text-[#24543B]">
            Accès réservé
          </h1>
          <p className="mt-2 text-sm text-[#4D5C54] leading-relaxed">
            Le compte <strong>{user.email}</strong> n’est pas autorisé à accéder
            au tableau de bord d’administration.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => void logout()}
              className="py-2.5 px-4 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62]"
            >
              Changer de compte
            </button>
            <Link
              to="/"
              className="text-sm text-[#58665E] hover:text-[#24543B]"
            >
              Retourner à l’accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentTabLabel = TABS.find((t) => t.key === tab)?.label || '';

  return (
    <div className="min-h-screen bg-[#F6F4EC] flex flex-col lg:flex-row">
      <SEOHead
        title={`Administration – ${currentTabLabel}`}
        description="Tableau de bord sécurisé de gestion du cabinet Nutrition & Bien-Être."
      />

      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#24543B] text-[#F6F4EC] flex flex-col shrink-0">
        <div className="p-6 border-b border-white/15">
          <Link to="/" className="font-display text-lg font-semibold text-white block">
            {settings.cabinetName}
          </Link>
          <div className="text-xs text-[#C6D8CC] mt-1 truncate">
            {user.email}
          </div>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible flex-1">
          {TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors text-left ${
                  active
                    ? 'bg-white/15 text-white'
                    : 'text-[#DCE8DF] hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/15 flex lg:flex-col gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#DCE8DF] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Voir le site public
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#EBA45B] hover:text-white text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white border-b border-[#24543B]/10 px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-sm text-[#58665E]">
            <span>Administration</span>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span className="font-semibold text-[#24543B]">{currentTabLabel}</span>
          </div>
          <button
            type="button"
            onClick={() => void handleRefreshAll()}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#24543B]/15 rounded-lg text-[#24543B] hover:bg-[#F6F4EC] disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            Actualiser
          </button>
        </header>

        <main className="p-6 lg:p-8 flex-1 max-w-6xl w-full">
          {seedFeedback && (
            <div className="mb-6 p-4 rounded-xl bg-white border border-[#438B62]/30 text-sm text-[#24543B]">
              {seedFeedback}
            </div>
          )}

          {loadingData && tab === 'overview' && appointments.length === 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((k) => (
                <div
                  key={k}
                  className="h-28 rounded-xl bg-white border border-[#24543B]/10 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <>
              {tab === 'overview' && (
                <AdminOverview
                  appointments={appointments}
                  messages={messages}
                  articles={articles}
                  services={services}
                  testimonials={testimonials}
                  isUsingFallback={isUsingFallback && articles.length === 0 && services.length === 0}
                  seeding={seeding}
                  onSeedDefaults={handleSeed}
                />
              )}
              {tab === 'appointments' && (
                <AdminAppointments
                  appointments={appointments}
                  onChanged={handleRefreshAll}
                />
              )}
              {tab === 'messages' && (
                <AdminMessages messages={messages} onChanged={handleRefreshAll} />
              )}
              {tab === 'articles' && (
                <AdminArticles
                  articles={articles}
                  userId={user.uid}
                  defaultAuthor={settings.practitionerName}
                  onChanged={handleRefreshAll}
                />
              )}
              {tab === 'services' && (
                <AdminServices services={services} onChanged={handleRefreshAll} />
              )}
              {tab === 'testimonials' && (
                <AdminTestimonials
                  testimonials={testimonials}
                  onChanged={handleRefreshAll}
                />
              )}
              {tab === 'settings' && (
                <AdminSettings
                  initialSettings={settings}
                  onSaved={handleRefreshAll}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};
