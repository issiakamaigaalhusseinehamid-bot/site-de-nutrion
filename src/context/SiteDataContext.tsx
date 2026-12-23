import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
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
      const [settingsSnap, articlesSnap, servicesSnap, testimonialsSnap] =
        await Promise.allSettled([
          getDoc(doc(db, 'siteSettings', 'general')),
          getDocs(
            query(
              collection(db, 'articles'),
              where('published', '==', true),
              limit(40)
            )
          ),
          getDocs(
            query(
              collection(db, 'services'),
              where('active', '==', true),
              limit(30)
            )
          ),
          getDocs(
            query(
              collection(db, 'testimonials'),
              where('published', '==', true),
              limit(20)
            )
          ),
        ]);

      let hasRemoteData = false;

      if (settingsSnap.status === 'fulfilled' && settingsSnap.value.exists()) {
        setSettings(settingsSnap.value.data() as SiteSettings);
        hasRemoteData = true;
      }

      if (articlesSnap.status === 'fulfilled' && !articlesSnap.value.empty) {
        const fetched = articlesSnap.value.docs.map(
          (d) => ({ id: d.id, ...d.data() } as Article)
        );
        fetched.sort((a, b) => {
          const ta =
            a.createdAt && typeof a.createdAt === 'object' && 'toMillis' in a.createdAt
              ? a.createdAt.toMillis()
              : new Date(String(a.createdAt || 0)).getTime();
          const tb =
            b.createdAt && typeof b.createdAt === 'object' && 'toMillis' in b.createdAt
              ? b.createdAt.toMillis()
              : new Date(String(b.createdAt || 0)).getTime();
          return tb - ta;
        });
        setArticles(fetched);
        hasRemoteData = true;
      } else if (articlesSnap.status === 'fulfilled') {
        setArticles(DEFAULT_ARTICLES);
      }

      if (servicesSnap.status === 'fulfilled' && !servicesSnap.value.empty) {
        const fetched = servicesSnap.value.docs.map(
          (d) => ({ id: d.id, ...d.data() } as ServiceItem)
        );
        fetched.sort((a, b) => a.order - b.order);
        setServices(fetched);
        hasRemoteData = true;
      } else if (servicesSnap.status === 'fulfilled') {
        setServices(DEFAULT_SERVICES);
      }

      if (
        testimonialsSnap.status === 'fulfilled' &&
        !testimonialsSnap.value.empty
      ) {
        const fetched = testimonialsSnap.value.docs.map(
          (d) => ({ id: d.id, ...d.data() } as Testimonial)
        );
        setTestimonials(fetched);
        hasRemoteData = true;
      } else if (testimonialsSnap.status === 'fulfilled') {
        setTestimonials(DEFAULT_TESTIMONIALS);
      }

      setIsUsingFallback(!hasRemoteData);
    } catch (error) {
      console.error('Chargement des données publiques en mode local:', error);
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
