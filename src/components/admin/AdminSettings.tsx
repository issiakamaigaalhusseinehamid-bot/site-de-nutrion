import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { settingsSchema } from '../../lib/validation';
import type { SiteSettings } from '../../types/models';

interface AdminSettingsProps {
  initialSettings: SiteSettings;
  onSaved: () => Promise<void>;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({
  initialSettings,
  onSaved,
}) => {
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedOk, setSavedOk] = useState(false);

  useEffect(() => {
    setForm(initialSettings);
  }, [initialSettings]);

  const setField = (key: keyof SiteSettings, value: string) => {
    setSavedOk(false);
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSavedOk(false);

    const parsed = settingsSchema.safeParse(form);
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || 'Champs invalides.');
      return;
    }

    setSaving(true);
    try {
      await setDoc(doc(db, 'siteSettings', 'general'), {
        ...parsed.data,
        updatedAt: serverTimestamp(),
      });
      await onSaved();
      setSavedOk(true);
    } catch (error) {
      setErrorMsg('Impossible d’enregistrer les informations du cabinet.');
      handleFirestoreError(error, OperationType.WRITE, 'siteSettings/general');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-8 rounded-xl border border-[#24543B]/10 space-y-6 max-w-3xl"
    >
      <div>
        <h3 className="font-display text-lg font-semibold text-[#24543B]">
          Identité &amp; coordonnées du cabinet
        </h3>
        <p className="text-xs text-[#58665E] mt-1">
          Les modifications s’appliquent immédiatement à l’en-tête, au pied de
          page, aux pages Contact et Rendez-vous.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Nom du cabinet
          </label>
          <input
            type="text"
            required
            maxLength={80}
            value={form.cabinetName}
            onChange={(e) => setField('cabinetName', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Slogan
          </label>
          <input
            type="text"
            required
            maxLength={160}
            value={form.tagline}
            onChange={(e) => setField('tagline', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Praticien(ne)
          </label>
          <input
            type="text"
            required
            maxLength={100}
            value={form.practitionerName}
            onChange={(e) => setField('practitionerName', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Titre / qualification
          </label>
          <input
            type="text"
            required
            maxLength={140}
            value={form.practitionerTitle}
            onChange={(e) => setField('practitionerTitle', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Adresse
          </label>
          <input
            type="text"
            required
            maxLength={180}
            value={form.address}
            onChange={(e) => setField('address', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Code postal &amp; ville
          </label>
          <input
            type="text"
            required
            maxLength={100}
            value={form.city}
            onChange={(e) => setField('city', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Téléphone
          </label>
          <input
            type="tel"
            required
            maxLength={30}
            value={form.phone}
            onChange={(e) => setField('phone', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm tabular-nums focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Numéro WhatsApp (format international)
          </label>
          <input
            type="tel"
            required
            maxLength={30}
            value={form.whatsapp}
            onChange={(e) => setField('whatsapp', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm tabular-nums focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#243029] mb-1">
            E-mail de contact
          </label>
          <input
            type="email"
            required
            maxLength={140}
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Horaires semaine
          </label>
          <input
            type="text"
            maxLength={120}
            value={form.hoursWeek}
            onChange={(e) => setField('hoursWeek', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Horaires samedi
          </label>
          <input
            type="text"
            maxLength={120}
            value={form.hoursSaturday}
            onChange={(e) => setField('hoursSaturday', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Lien Facebook
          </label>
          <input
            type="url"
            maxLength={240}
            value={form.facebookUrl}
            onChange={(e) => setField('facebookUrl', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#243029] mb-1">
            Lien Instagram
          </label>
          <input
            type="url"
            maxLength={240}
            value={form.instagramUrl}
            onChange={(e) => setField('instagramUrl', e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
          />
        </div>
      </div>

      {errorMsg && (
        <p className="text-sm text-red-700 bg-red-50 px-4 py-2 rounded-lg">
          {errorMsg}
        </p>
      )}
      {savedOk && (
        <p className="inline-flex items-center gap-2 text-sm text-[#24543B] bg-[#F6F4EC] px-4 py-2 rounded-lg">
          <CheckCircle2 className="w-4 h-4 text-[#438B62]" />
          Paramètres enregistrés avec succès.
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] disabled:opacity-60 transition-colors"
        >
          {saving ? 'Enregistrement…' : 'Enregistrer les modifications'}
        </button>
      </div>
    </form>
  );
};
