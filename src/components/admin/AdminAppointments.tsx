import React, { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { buildWhatsAppLink } from '../../lib/validation';
import type { Appointment, AppointmentStatus } from '../../types/models';

interface AdminAppointmentsProps {
  appointments: Appointment[];
  onChanged: () => Promise<void>;
}

const STATUS_LABELS: Record<AppointmentStatus, string> = {
  pending: 'En attente',
  confirmed: 'Confirmé',
  completed: 'Terminé',
  cancelled: 'Annulé',
};

export const AdminAppointments: React.FC<AdminAppointmentsProps> = ({
  appointments,
  onChanged,
}) => {
  const [filter, setFilter] = useState<'all' | AppointmentStatus>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const list =
      filter === 'all'
        ? appointments
        : appointments.filter((a) => a.status === filter);
    return [...list].sort((a, b) => b.preferredDate.localeCompare(a.preferredDate));
  }, [appointments, filter]);

  const handleStatusChange = async (
    item: Appointment,
    status: AppointmentStatus
  ) => {
    setBusyId(item.id);
    try {
      await updateDoc(doc(db, 'appointments', item.id), {
        status,
        updatedAt: serverTimestamp(),
      });
      await onChanged();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `appointments/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: Appointment) => {
    setBusyId(item.id);
    try {
      await deleteDoc(doc(db, 'appointments', item.id));
      await onChanged();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `appointments/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 bg-[#F6F4EC] p-1 rounded-lg">
          {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map(
            (key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  filter === key
                    ? 'bg-white text-[#24543B] shadow-sm'
                    : 'text-[#58665E] hover:text-[#24543B]'
                }`}
              >
                {key === 'all' ? 'Tous' : STATUS_LABELS[key]}
              </button>
            )
          )}
        </div>
        <span className="text-xs text-[#58665E] tabular-nums">
          {filtered.length} rendez-vous
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl bg-white border border-[#24543B]/10 text-center text-sm text-[#58665E]">
          Aucun rendez-vous dans cette vue pour le moment.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl border border-[#24543B]/10">
          <table className="w-full text-left text-sm min-w-[780px]">
            <thead className="bg-[#F6F4EC] text-xs font-semibold text-[#24543B]">
              <tr>
                <th className="py-3 px-4">Réf. &amp; Client</th>
                <th className="py-3 px-4">Motif &amp; Format</th>
                <th className="py-3 px-4">Date souhaitée</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#24543B]/8">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#F6F4EC]/40">
                  <td className="py-3.5 px-4 align-top">
                    <div className="font-semibold text-[#243029]">
                      {item.fullName}
                    </div>
                    <div className="text-xs text-[#58665E] tabular-nums">
                      {item.reference}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <div className="text-[#243029]">{item.serviceReason}</div>
                    <div className="text-xs text-[#58665E]">
                      {item.consultationType}
                    </div>
                    {item.message && (
                      <div className="text-xs text-[#4D5C54] mt-1 max-w-[240px]">
                        {item.message}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 align-top tabular-nums whitespace-nowrap">
                    <div className="text-[#243029]">{item.preferredDate}</div>
                    <div className="text-xs text-[#58665E]">
                      {item.preferredTime}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs space-y-1">
                    <div>
                      <a
                        href={`mailto:${item.email}`}
                        className="text-[#438B62] hover:text-[#24543B]"
                      >
                        {item.email}
                      </a>
                    </div>
                    <div className="tabular-nums text-[#4D5C54]">
                      {item.phone}
                    </div>
                    <div>
                      <a
                        href={buildWhatsAppLink(
                          item.phone,
                          `Bonjour ${item.fullName}, concernant votre demande de rendez-vous ${item.reference} (${item.preferredDate} à ${item.preferredTime}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#24543B] underline hover:text-[#438B62]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <select
                      aria-label={`Statut du rendez-vous ${item.reference}`}
                      disabled={busyId === item.id}
                      value={item.status}
                      onChange={(e) =>
                        void handleStatusChange(
                          item,
                          e.target.value as AppointmentStatus
                        )
                      }
                      className="px-2.5 py-1.5 text-xs rounded-md border border-[#24543B]/20 bg-white focus:border-[#438B62] focus:outline-none"
                    >
                      {Object.entries(STATUS_LABELS).map(([val, label]) => (
                        <option key={val} value={val}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 align-top text-right">
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void handleDelete(item)}
                      aria-label={`Supprimer ${item.reference}`}
                      className="p-2 text-[#58665E] hover:text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
