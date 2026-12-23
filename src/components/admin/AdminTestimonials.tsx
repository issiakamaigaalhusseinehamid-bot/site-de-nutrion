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
import { generateDocId, testimonialSchema } from '../../lib/validation';
import type { Testimonial } from '../../types/models';

interface AdminTestimonialsProps {
  testimonials: Testimonial[];
  onChanged: () => Promise<void>;
}

export const AdminTestimonials: React.FC<AdminTestimonialsProps> = ({
  testimonials,
  onChanged,
}) => {
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [creating, setCreating] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [role, setRole] = useState('');
  const [quote, setQuote] = useState('');
  const [outcome, setOutcome] = useState('');
  const [rating, setRating] = useState(5);
  const [published, setPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetForm = () => {
    setEditing(null);
    setCreating(false);
    setAuthorName('');
    setRole('');
    setQuote('');
    setOutcome('');
    setRating(5);
    setPublished(true);
    setErrorMsg(null);
  };

  const openEdit = (t: Testimonial) => {
    setCreating(false);
    setEditing(t);
    setAuthorName(t.authorName);
    setRole(t.role);
    setQuote(t.quote);
    setOutcome(t.outcome);
    setRating(t.rating);
    setPublished(t.published);
    setErrorMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = testimonialSchema.safeParse({
      authorName,
      role,
      quote,
      outcome,
      rating: Number(rating),
      published,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || 'Champs invalides.');
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        await updateDoc(doc(db, 'testimonials', editing.id), {
          ...parsed.data,
          updatedAt: serverTimestamp(),
        });
      } else {
        const id = generateDocId('avis');
        await setDoc(doc(db, 'testimonials', id), {
          ...parsed.data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await onChanged();
      resetForm();
    } catch (error) {
      setErrorMsg('Impossible d’enregistrer ce témoignage.');
      handleFirestoreError(
        error,
        editing ? OperationType.UPDATE : OperationType.CREATE,
        editing ? `testimonials/${editing.id}` : 'testimonials'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      await onChanged();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `testimonials/${id}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-[#58665E] tabular-nums">
          {testimonials.length} témoignages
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
          Nouveau témoignage
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={handleSave}
          className="bg-white p-6 rounded-xl border border-[#24543B]/15 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#24543B]">
              {editing ? 'Modifier le témoignage' : 'Ajouter un témoignage'}
            </h3>
            <button type="button" onClick={resetForm} className="p-1 text-[#58665E]">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Nom du client *
              </label>
              <input
                type="text"
                required
                maxLength={80}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Profil / accompagnement *
              </label>
              <input
                type="text"
                required
                maxLength={100}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Note (1 à 5)
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm bg-white focus:border-[#438B62] focus:outline-none"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} / 5
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243029] mb-1">
              Résultat court (optionnel)
            </label>
            <input
              type="text"
              maxLength={120}
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243029] mb-1">
              Témoignage *
            </label>
            <textarea
              rows={3}
              required
              maxLength={600}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[#243029] cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="accent-[#24543B]"
            />
            Publié sur la page d’accueil
          </label>

          {errorMsg && (
            <p className="text-sm text-red-700 bg-red-50 px-4 py-2 rounded-lg">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] disabled:opacity-60"
            >
              {saving ? 'Enregistrement…' : 'Enregistrer'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 border border-[#24543B]/15 text-sm font-medium rounded-lg text-[#4D5C54]"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {testimonials.length === 0 ? (
        <div className="p-10 rounded-xl bg-white border border-[#24543B]/10 text-center text-sm text-[#58665E]">
          Aucun témoignage enregistré dans Firestore.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#24543B]/10 divide-y divide-[#24543B]/8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F6F4EC]/40"
            >
              <div className="max-w-xl">
                <div className="text-xs text-[#58665E]">
                  {t.authorName} · {t.rating}/5 ·{' '}
                  {t.published ? 'Publié' : 'Masqué'}
                </div>
                <p className="text-sm text-[#344139] mt-1 line-clamp-2">
                  « {t.quote} »
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(t)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#24543B]/15 rounded-lg text-[#24543B] hover:bg-[#F6F4EC]"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(t.id)}
                  aria-label="Supprimer le témoignage"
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
