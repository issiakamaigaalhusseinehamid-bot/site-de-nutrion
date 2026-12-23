import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CalendarCheck,
  Download,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SEOHead } from '../components/SEOHead';
import {
  handleFirestoreError,
  isOfflineError,
  OperationType,
} from '../lib/firebase';
import { restCreateWithServerTime } from '../lib/firestoreRest';
import {
  appointmentSchema,
  buildWhatsAppLink,
  downloadCalendarInvite,
  formatFrenchDate,
  generateBookingRef,
  generateDocId,
} from '../lib/validation';
import type { ConsultationType } from '../types/models';

const TIME_SLOTS = [
  '09:00',
  '09:45',
  '10:30',
  '11:15',
  '14:00',
  '14:45',
  '15:30',
  '16:15',
  '17:00',
  '17:45',
  '18:15',
];

const CONSULTATION_TYPES: ConsultationType[] = [
  'Au cabinet',
  'Visioconférence',
  'Téléphone',
];

interface ConfirmedBooking {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  serviceReason: string;
  consultationType: ConsultationType;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export const BookingPage: React.FC = () => {
  const { settings, services } = useSiteData();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const serviceOptions = useMemo(
    () => services.map((s) => s.title),
    [services]
  );

  const initialReason =
    preselectedService && serviceOptions.includes(preselectedService)
      ? preselectedService
      : preselectedService || serviceOptions[0] || 'Consultation nutritionnelle individuelle';

  const todayIso = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceReason, setServiceReason] = useState(initialReason);
  const [consultationType, setConsultationType] =
    useState<ConsultationType>('Au cabinet');
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState('10:30');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmedBooking | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = appointmentSchema.safeParse({
      fullName,
      email,
      phone,
      serviceReason,
      consultationType,
      preferredDate,
      preferredTime,
      message,
    });

    if (!parsed.success) {
      setErrorMsg(
        parsed.error.issues[0]?.message || 'Veuillez vérifier vos informations.'
      );
      return;
    }

    setSubmitting(true);
    const id = generateDocId('rdv');
    const reference = generateBookingRef();

    try {
      await restCreateWithServerTime('appointments', id, {
        reference,
        ...parsed.data,
        status: 'pending',
      });
      setConfirmation({
        reference,
        ...parsed.data,
      });
    } catch (error) {
      if (isOfflineError(error)) {
        setErrorMsg(
          'Connexion au serveur momentanément indisponible. Vérifiez votre connexion Internet ou confirmez directement votre demande via WhatsApp.'
        );
        return;
      }
      setErrorMsg(
        'Votre demande n’a pas pu être transmise. Veuillez réessayer ou utiliser le bouton WhatsApp ci-contre.'
      );
      handleFirestoreError(error, OperationType.CREATE, `appointments/${id}`);
    } finally {
      setSubmitting(false);
    }
  };

  const quickWhatsAppHref = buildWhatsAppLink(
    settings.whatsapp,
    `Bonjour, je souhaite prendre rendez-vous pour : ${serviceReason}.`
  );

  return (
    <>
      <SEOHead
        title="Prendre rendez-vous – Réservation en ligne"
        description="Réservez votre consultation de nutrition au cabinet, en visioconférence ou par téléphone. Confirmation rapide et contact WhatsApp."
      />

      <section className="bg-[#F6F4EC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Prendre rendez-vous
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24543B] leading-tight">
              Réservez votre consultation en quelques instants
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#4D5C54] leading-relaxed">
              Sélectionnez le motif, le format et le créneau souhaités. Votre
              demande est enregistrée de façon sécurisée et vous recevez une
              confirmation rapide.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            {confirmation ? (
              <div className="bg-[#F6F4EC] p-8 sm:p-10 rounded-2xl border border-[#24543B]/10">
                <CalendarCheck className="w-12 h-12 text-[#438B62] mb-4" />
                <p className="text-xs font-medium text-[#438B62] mb-1">
                  Référence de demande : {confirmation.reference}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#24543B]">
                  Merci {confirmation.fullName}, votre demande est enregistrée
                </h2>
                <p className="mt-3 text-sm md:text-base text-[#4D5C54] leading-relaxed">
                  Un récapitulatif est prêt ci-dessous. Notre cabinet vous
                  confirmera définitivement ce créneau par e-mail à{' '}
                  <strong>{confirmation.email}</strong> ou par téléphone.
                </p>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-6 rounded-xl border border-[#24543B]/10 text-sm">
                  <div>
                    <dt className="text-[#58665E]">Motif</dt>
                    <dd className="font-semibold text-[#243029] mt-0.5">
                      {confirmation.serviceReason}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#58665E]">Type de consultation</dt>
                    <dd className="font-semibold text-[#243029] mt-0.5">
                      {confirmation.consultationType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#58665E]">Date souhaitée</dt>
                    <dd className="font-semibold text-[#243029] mt-0.5 capitalize">
                      {formatFrenchDate(confirmation.preferredDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#58665E]">Heure souhaitée</dt>
                    <dd className="font-semibold text-[#243029] mt-0.5 tabular-nums">
                      {confirmation.preferredTime}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      downloadCalendarInvite({
                        ...confirmation,
                        location: `${settings.address}, ${settings.city}`,
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Ajouter au calendrier (.ics)
                  </button>
                  <a
                    href={buildWhatsAppLink(
                      settings.whatsapp,
                      `Bonjour, je viens d'envoyer une demande de rendez-vous (${confirmation.reference}) pour le ${confirmation.preferredDate} à ${confirmation.preferredTime} (${confirmation.consultationType}) – ${confirmation.serviceReason}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#24543B]/20 text-[#24543B] text-sm font-medium rounded-lg hover:bg-[#ECE8DA]/60 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#438B62]" />
                    Confirmer via WhatsApp
                  </a>
                  <a
                    href={`mailto:${settings.email}?subject=${encodeURIComponent(
                      `Demande RDV ${confirmation.reference} – ${confirmation.fullName}`
                    )}&body=${encodeURIComponent(
                      `Bonjour,\n\nJe confirme ma demande de rendez-vous (${confirmation.reference}) :\n- Motif : ${confirmation.serviceReason}\n- Format : ${confirmation.consultationType}\n- Date souhaitée : ${confirmation.preferredDate} à ${confirmation.preferredTime}\n- Téléphone : ${confirmation.phone}\n\n${confirmation.message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#24543B]/20 text-[#24543B] text-sm font-medium rounded-lg hover:bg-[#ECE8DA]/60 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#438B62]" />
                    Copie par e-mail
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-8 text-sm font-medium text-[#438B62] hover:text-[#24543B]"
                >
                  Effectuer une nouvelle demande
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white p-7 sm:p-10 rounded-2xl border border-[#24543B]/12 space-y-6"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rdv-name"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Nom et prénom *
                    </label>
                    <input
                      id="rdv-name"
                      type="text"
                      required
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex : Aminata Diallo"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rdv-email"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Adresse e-mail *
                    </label>
                    <input
                      id="rdv-email"
                      type="email"
                      required
                      maxLength={140}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aminata@exemple.sn"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rdv-phone"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Numéro de téléphone *
                    </label>
                    <input
                      id="rdv-phone"
                      type="tel"
                      required
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+221 77 000 00 00"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rdv-reason"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Motif de consultation *
                    </label>
                    <select
                      id="rdv-reason"
                      value={serviceReason}
                      onChange={(e) => setServiceReason(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm bg-white focus:border-[#438B62] focus:outline-none"
                    >
                      {!serviceOptions.includes(serviceReason) && (
                        <option value={serviceReason}>{serviceReason}</option>
                      )}
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#243029] mb-2">
                    Type de consultation *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CONSULTATION_TYPES.map((type) => {
                      const active = consultationType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setConsultationType(type)}
                          className={`px-4 py-3 rounded-lg text-sm font-medium border transition-colors ${
                            active
                              ? 'bg-[#24543B] text-white border-[#24543B]'
                              : 'bg-white text-[#4D5C54] border-[#24543B]/20 hover:border-[#438B62]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rdv-date"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Date souhaitée *
                    </label>
                    <input
                      id="rdv-date"
                      type="date"
                      required
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rdv-time"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Heure souhaitée *
                    </label>
                    <select
                      id="rdv-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm bg-white focus:border-[#438B62] focus:outline-none tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rdv-message"
                    className="block text-sm font-medium text-[#243029] mb-1.5"
                  >
                    Message complémentaire (optionnel)
                  </label>
                  <textarea
                    id="rdv-message"
                    rows={4}
                    maxLength={1200}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Partagez brièvement vos attentes, disponibilités ou questions…"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none resize-y"
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-red-700 bg-red-50 px-4 py-2.5 rounded-lg">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Enregistrement…' : 'Confirmer ma demande'}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F6F4EC] p-7 rounded-2xl">
              <h2 className="font-display text-lg font-semibold text-[#24543B]">
                Besoin d’un échange rapide ?
              </h2>
              <p className="mt-2 text-sm text-[#4D5C54] leading-relaxed">
                Vous pouvez également nous écrire directement sur WhatsApp pour
                vérifier une disponibilité ou poser une première question.
              </p>
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Contacter sur WhatsApp
              </a>
            </div>

            <div className="p-7 rounded-2xl border border-[#24543B]/10 space-y-3 text-sm text-[#4D5C54]">
              <h3 className="font-display text-base font-semibold text-[#24543B]">
                Horaires d’ouverture
              </h3>
              <p>{settings.hoursWeek}</p>
              <p>{settings.hoursSaturday}</p>
              <div className="pt-3 border-t border-[#24543B]/10 flex items-start gap-2.5 text-xs">
                <ShieldCheck
                  className="w-4 h-4 text-[#438B62] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Vos données personnelles sont traitées de façon strictement
                  confidentielle et accessibles uniquement par le cabinet.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
