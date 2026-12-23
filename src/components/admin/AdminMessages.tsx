import React, { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { formatTimestamp } from '../../lib/validation';
import type { ContactMessage, MessageStatus } from '../../types/models';

interface AdminMessagesProps {
  messages: ContactMessage[];
  onChanged: () => Promise<void>;
}

const STATUS_LABELS: Record<MessageStatus, string> = {
  new: 'Nouveau',
  read: 'Lu',
  replied: 'Répondu',
  archived: 'Archivé',
};

export const AdminMessages: React.FC<AdminMessagesProps> = ({
  messages,
  onChanged,
}) => {
  const [typeFilter, setTypeFilter] = useState<'all' | 'contact' | 'programme'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return typeFilter === 'all'
      ? messages
      : messages.filter((m) => m.type === typeFilter);
  }, [messages, typeFilter]);

  const handleStatus = async (item: ContactMessage, status: MessageStatus) => {
    setBusyId(item.id);
    try {
      await updateDoc(doc(db, 'contactMessages', item.id), {
        status,
        updatedAt: serverTimestamp(),
      });
      await onChanged();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `contactMessages/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: ContactMessage) => {
    setBusyId(item.id);
    try {
      await deleteDoc(doc(db, 'contactMessages', item.id));
      await onChanged();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `contactMessages/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-1.5 bg-[#F6F4EC] p-1 rounded-lg">
          {[
            { key: 'all', label: 'Toutes les demandes' },
            { key: 'contact', label: 'Messages contact' },
            { key: 'programme', label: 'Demandes programme' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setTypeFilter(tab.key as 'all' | 'contact' | 'programme')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                typeFilter === tab.key
                  ? 'bg-white text-[#24543B] shadow-sm'
                  : 'text-[#58665E] hover:text-[#24543B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#58665E] tabular-nums">
          {filtered.length} entrées
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl bg-white border border-[#24543B]/10 text-center text-sm text-[#58665E]">
          Aucun message ou demande de programme reçu.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-xl bg-white border border-[#24543B]/10 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="text-xs text-[#58665E] mb-1">
                    <span>
                      {item.type === 'programme'
                        ? 'Demande de programme'
                        : 'Message de contact'}
                    </span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{formatTimestamp(item.createdAt)}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#24543B]">
                    {item.subject}
                  </h3>
                  <div className="text-sm text-[#4D5C54] mt-0.5">
                    {item.fullName} ·{' '}
                    <a
                      href={`mailto:${item.email}`}
                      className="text-[#438B62] hover:underline"
                    >
                      {item.email}
                    </a>
                    {item.phone && <span className="tabular-nums"> · {item.phone}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label="Statut de la demande"
                    disabled={busyId === item.id}
                    value={item.status}
                    onChange={(e) =>
                      void handleStatus(item, e.target.value as MessageStatus)
                    }
                    className="px-2.5 py-1.5 text-xs rounded-md border border-[#24543B]/20 bg-white focus:border-[#438B62] focus:outline-none"
                  >
                    {Object.entries(STATUS_LABELS).map(([val, label]) => (
                      <option key={val} value={val}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => void handleDelete(item)}
                    aria-label="Supprimer le message"
                    className="p-2 text-[#58665E] hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {item.goal && (
                <div className="text-xs text-[#24543B] bg-[#F6F4EC] px-3 py-2 rounded-lg">
                  <strong>Objectif :</strong> {item.goal}
                </div>
              )}

              <p className="text-sm text-[#344139] leading-relaxed whitespace-pre-line">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
