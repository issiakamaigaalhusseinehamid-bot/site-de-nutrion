import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import {
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { MEDIA_ASSETS } from '../../data/seedData';
import { articleSchema, generateDocId, slugify } from '../../lib/validation';
import {
  ARTICLE_CATEGORIES,
  type Article,
  type ArticleCategory,
} from '../../types/models';

interface AdminArticlesProps {
  articles: Article[];
  userId: string;
  defaultAuthor: string;
  onChanged: () => Promise<void>;
}

const IMAGE_PRESETS = [
  { label: 'Marché & produits locaux', url: MEDIA_ASSETS.articleEquilibre },
  { label: 'Nutrition sportive locale', url: MEDIA_ASSETS.articleSport },
  { label: 'Goûter familial tropical', url: MEDIA_ASSETS.articleFamille },
  { label: 'Hydratation & bissap', url: MEDIA_ASSETS.programHydratation },
  { label: 'Bol fonio & poisson', url: MEDIA_ASSETS.heroBowl },
];

export const AdminArticles: React.FC<AdminArticlesProps> = ({
  articles,
  userId,
  defaultAuthor,
  onChanged,
}) => {
  const [editing, setEditing] = useState<Article | null>(null);
  const [creating, setCreating] = useState(false);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<ArticleCategory>('Bases & équilibre');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState(MEDIA_ASSETS.articleEquilibre);
  const [imageAlt, setImageAlt] = useState('');
  const [authorName, setAuthorName] = useState(defaultAuthor);
  const [readTime, setReadTime] = useState('5 min');
  const [published, setPublished] = useState(true);
  const [featured, setFeatured] = useState(false);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetForm = () => {
    setEditing(null);
    setCreating(false);
    setTitle('');
    setSlug('');
    setCategory('Bases & équilibre');
    setExcerpt('');
    setContent('');
    setImageUrl(MEDIA_ASSETS.articleEquilibre);
    setImageAlt('');
    setAuthorName(defaultAuthor);
    setReadTime('5 min');
    setPublished(true);
    setFeatured(false);
    setErrorMsg(null);
  };

  const openEdit = (art: Article) => {
    setCreating(false);
    setEditing(art);
    setTitle(art.title);
    setSlug(art.slug);
    setCategory(art.category);
    setExcerpt(art.excerpt);
    setContent(art.content);
    setImageUrl(art.imageUrl);
    setImageAlt(art.imageAlt);
    setAuthorName(art.authorName);
    setReadTime(art.readTime);
    setPublished(art.published);
    setFeatured(art.featured);
    setErrorMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const finalSlug = slug.trim() || slugify(title);
    const parsed = articleSchema.safeParse({
      slug: finalSlug,
      title,
      category,
      excerpt,
      content,
      imageUrl,
      imageAlt: imageAlt || title,
      authorName,
      readTime,
      published,
      featured,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || 'Champs invalides.');
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        await updateDoc(doc(db, 'articles', editing.id), {
          ...parsed.data,
          updatedAt: serverTimestamp(),
        });
      } else {
        const id = generateDocId('art');
        await setDoc(doc(db, 'articles', id), {
          ...parsed.data,
          createdBy: userId,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await onChanged();
      resetForm();
    } catch (error) {
      setErrorMsg('Impossible d’enregistrer l’article.');
      handleFirestoreError(
        error,
        editing ? OperationType.UPDATE : OperationType.CREATE,
        editing ? `articles/${editing.id}` : 'articles'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
      await onChanged();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `articles/${id}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-[#58665E] tabular-nums">
          {articles.length} articles dans la base
        </span>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setCreating(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#24543B] text-white text-xs font-semibold rounded-lg hover:bg-[#438B62] transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Nouvel article
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={handleSave}
          className="bg-white p-6 rounded-xl border border-[#24543B]/15 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#24543B]">
              {editing ? 'Modifier l’article' : 'Publier un nouvel article'}
            </h3>
            <button
              type="button"
              onClick={resetForm}
              className="p-1 text-[#58665E] hover:text-[#24543B]"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Titre *
              </label>
              <input
                type="text"
                required
                maxLength={160}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!editing) setSlug(slugify(e.target.value));
                }}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Slug URL *
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Catégorie
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm bg-white focus:border-[#438B62] focus:outline-none"
              >
                {ARTICLE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Temps de lecture
              </label>
              <input
                type="text"
                maxLength={24}
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Illustration
              </label>
              <select
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm bg-white focus:border-[#438B62] focus:outline-none"
              >
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243029] mb-1">
              Résumé / extrait SEO *
            </label>
            <textarea
              rows={2}
              required
              maxLength={360}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243029] mb-1">
              Contenu (utilisez « ## Titre » et « - Élément » pour structurer) *
            </label>
            <textarea
              rows={7}
              required
              maxLength={12000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#243029]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="accent-[#24543B]"
              />
              Publié sur le site
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#24543B]"
              />
              Mettre à la une (Accueil)
            </label>
          </div>

          {errorMsg && (
            <p className="text-sm text-red-700 bg-red-50 px-4 py-2 rounded-lg">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] disabled:opacity-60 transition-colors"
            >
              {saving ? 'Enregistrement…' : 'Enregistrer'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 border border-[#24543B]/15 text-sm font-medium rounded-lg text-[#4D5C54] hover:bg-[#F6F4EC]"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {articles.length === 0 ? (
        <div className="p-10 rounded-xl bg-white border border-[#24543B]/10 text-center text-sm text-[#58665E]">
          Aucun article enregistré dans Firestore. Initialisez les données par
          défaut ou créez votre premier article.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#24543B]/10 divide-y divide-[#24543B]/8">
          {articles.map((art) => (
            <div
              key={art.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F6F4EC]/40"
            >
              <div>
                <div className="text-xs text-[#58665E]">
                  <span>{art.category}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{art.published ? 'Publié' : 'Brouillon'}</span>
                  {art.featured && (
                    <>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="text-[#438B62] font-medium">À la une</span>
                    </>
                  )}
                </div>
                <div className="font-semibold text-[#243029] text-sm mt-0.5">
                  {art.title}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(art)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#24543B]/15 rounded-lg text-[#24543B] hover:bg-[#F6F4EC]"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(art.id)}
                  aria-label="Supprimer l'article"
                  className="p-2 text-[#58665E] hover:text-red-700 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
