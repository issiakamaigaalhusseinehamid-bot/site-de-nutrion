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
import { generateDocId, serviceSchema } from '../../lib/validation';
import type { ServiceItem } from '../../types/models';

interface AdminServicesProps {
  services: ServiceItem[];
  onChanged: () => Promise<void>;
}

export const AdminServices: React.FC<AdminServicesProps> = ({
  services,
  onChanged,
}) => {
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [creating, setCreating] = useState(false);

  const [order, setOrder] = useState(1);
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [objectivesText, setObjectivesText] = useState('');
  const [duration, setDuration] = useState('60 min');
  const [format, setFormat] = useState('Cabinet ou visioconférence');
  const [active, setActive] = useState(true);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetForm = () => {
    setEditing(null);
    setCreating(false);
    setOrder(services.length + 1);
    setTitle('');
    setShortDescription('');
    setDescription('');
    setObjectivesText('');
    setDuration('60 min');
    setFormat('Cabinet ou visioconférence');
    setActive(true);
    setErrorMsg(null);
  };

  const openEdit = (svc: ServiceItem) => {
    setCreating(false);
    setEditing(svc);
    setOrder(svc.order);
    setTitle(svc.title);
    setShortDescription(svc.shortDescription);
    setDescription(svc.description);
    setObjectivesText(svc.objectives.join('\n'));
    setDuration(svc.duration);
    setFormat(svc.format);
    setActive(svc.active);
    setErrorMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const objectives = objectivesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 6);

    const parsed = serviceSchema.safeParse({
      order: Number(order),
      title,
      shortDescription,
      description,
      objectives,
      duration,
      format,
      active,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || 'Champs invalides.');
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        await updateDoc(doc(db, 'services', editing.id), {
          ...parsed.data,
          updatedAt: serverTimestamp(),
        });
      } else {
        const id = generateDocId('svc');
        await setDoc(doc(db, 'services', id), {
          ...parsed.data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await onChanged();
      resetForm();
    } catch (error) {
      setErrorMsg('Impossible d’enregistrer cette prestation.');
      handleFirestoreError(
        error,
        editing ? OperationType.UPDATE : OperationType.CREATE,
        editing ? `services/${editing.id}` : 'services'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'services', id));
      await onChanged();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `services/${id}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-[#58665E] tabular-nums">
          {services.length} prestations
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
          Nouveau service
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={handleSave}
          className="bg-white p-6 rounded-xl border border-[#24543B]/15 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#24543B]">
              {editing ? 'Modifier la prestation' : 'Ajouter une prestation'}
            </h3>
            <button
              type="button"
              onClick={resetForm}
              className="p-1 text-[#58665E] hover:text-[#24543B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Titre *
              </label>
              <input
                type="text"
                required
                maxLength={140}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Ordre
              </label>
              <input
                type="number"
                min={0}
                max={999}
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm tabular-nums focus:border-[#438B62] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Durée
              </label>
              <input
                type="text"
                maxLength={40}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243029] mb-1">
                Format
              </label>
              <input
                type="text"
                maxLength={80}
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243029] mb-1">
              Présentation courte *
            </label>
            <textarea
              rows={2}
              required
              maxLength={260}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243029] mb-1">
              Description complète *
            </label>
            <textarea
              rows={3}
              required
              maxLength={1600}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243029] mb-1">
              Objectifs (1 par ligne, max 6) *
            </label>
            <textarea
              rows={3}
              required
              value={objectivesText}
              onChange={(e) => setObjectivesText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[#243029] cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="accent-[#24543B]"
            />
            Visible sur le site public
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

      {services.length === 0 ? (
        <div className="p-10 rounded-xl bg-white border border-[#24543B]/10 text-center text-sm text-[#58665E]">
          Aucun service enregistré dans Firestore. Initialisez les données par
          défaut ou ajoutez une prestation.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#24543B]/10 divide-y divide-[#24543B]/8">
          {[...services]
            .sort((a, b) => a.order - b.order)
            .map((svc) => (
              <div
                key={svc.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F6F4EC]/40"
              >
                <div>
                  <div className="text-xs text-[#58665E] tabular-nums">
                    {String(svc.order).padStart(2, '0')} · {svc.duration} ·{' '}
                    {svc.active ? 'Actif' : 'Masqué'}
                  </div>
                  <div className="font-semibold text-[#243029] text-sm mt-0.5">
                    {svc.title}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(svc)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#24543B]/15 rounded-lg text-[#24543B] hover:bg-[#F6F4EC]"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Modifier
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(svc.id)}
                    aria-label="Supprimer le service"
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
