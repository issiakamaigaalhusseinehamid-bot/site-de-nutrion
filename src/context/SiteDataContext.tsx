import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { restGetDocument, restListByBoolean } from '../lib/firestoreRest';
import {
  DEFAULT_ARTICLES,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from '../data/seedData';
import type {
  Article,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '../types/models';
import { useAuth } from './AuthContext';

interface SiteDataContextValue {
  settings: SiteSettings;
  articles: Article[];
  services: ServiceItem[];
  testimonials: Testimonial[];
  loading: boolean;
  isUsingFallback: boolean;
  refreshPublicData: () => Promise<void>;
  seedDefaultContent: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, isAdmin } = useAuth();
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [articles, setArticles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(
    DEFAULT_TESTIMONIALS
  );
  const [loading, setLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(true);

  const refreshPublicData = useCallback(async () => {
    setLoading(true);
    try {
      // Read public collections via Firestore REST API to avoid WebChannel
      // 10-second connection timeouts behind restrictive proxies or iframes.
      const [settingsRes, articlesRes, servicesRes, testimonialsRes] =
        await Promise.allSettled([
          restGetDocument<SiteSettings>('siteSettings', 'general'),
          restListByBoolean<Article>('articles', 'published', true, 40),
          restListByBoolean<ServiceItem>('services', 'active', true, 30),
          restListByBoolean<Testimonial>('testimonials', 'published', true, 20),
        ]);

      let hasRemoteData = false;

      if (settingsRes.status === 'fulfilled' && settingsRes.value) {
        const { id: _id, ...rest } = settingsRes.value;
        setSettings(rest as SiteSettings);
        hasRemoteData = true;
      }

      if (articlesRes.status === 'fulfilled' && articlesRes.value.length > 0) {
        const fetched = [...articlesRes.value];
        fetched.sort((a, b) => {
          const ta = new Date(String(a.createdAt || 0)).getTime();
          const tb = new Date(String(b.createdAt || 0)).getTime();
          return tb - ta;
        });
        setArticles(fetched);
        hasRemoteData = true;
      } else if (articlesRes.status === 'fulfilled') {
        setArticles(DEFAULT_ARTICLES);
      }

      if (servicesRes.status === 'fulfilled' && servicesRes.value.length > 0) {
        const fetched = [...servicesRes.value].sort((a, b) => a.order - b.order);
        setServices(fetched);
        hasRemoteData = true;
      } else if (servicesRes.status === 'fulfilled') {
        setServices(DEFAULT_SERVICES);
      }

      if (
        testimonialsRes.status === 'fulfilled' &&
        testimonialsRes.value.length > 0
      ) {
        setTestimonials(testimonialsRes.value);
        hasRemoteData = true;
      } else if (testimonialsRes.status === 'fulfilled') {
        setTestimonials(DEFAULT_TESTIMONIALS);
      }

      setIsUsingFallback(!hasRemoteData);
    } catch (error) {
      console.warn('Chargement des données publiques en mode local:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const seedDefaultContent = useCallback(async () => {
    if (!user || !isAdmin) {
      throw new Error('Action réservée à l’administrateur vérifié.');
    }

    const batch = writeBatch(db);
    const now = serverTimestamp();

    batch.set(doc(db, 'siteSettings', 'general'), {
      ...DEFAULT_SETTINGS,
      updatedAt: now,
    });

    for (const svc of DEFAULT_SERVICES) {
      const { id, ...rest } = svc;
      batch.set(doc(db, 'services', id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const art of DEFAULT_ARTICLES) {
      const { id, ...rest } = art;
      batch.set(doc(db, 'articles', id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
        createdBy: user.uid,
      });
    }

    for (const t of DEFAULT_TESTIMONIALS) {
      const { id, ...rest } = t;
      batch.set(doc(db, 'testimonials', id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    try {
      await batch.commit();
      await refreshPublicData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
    }
  }, [user, isAdmin, refreshPublicData]);

  return (
    <SiteDataContext.Provider
      value={{
        settings,
        articles,
        services,
        testimonials,
        loading,
        isUsingFallback,
        refreshPublicData,
        seedDefaultContent,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = (): SiteDataContextValue => {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData doit être utilisé dans SiteDataProvider');
  }
  return ctx;
};
