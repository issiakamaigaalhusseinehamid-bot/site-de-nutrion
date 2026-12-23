import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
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
  buildWhatsAppLink,
  contactMessageSchema,
  generateDocId,
} from '../lib/validation';

export const ContactPage: React.FC = () => {
  const { settings } = useSiteData();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = contactMessageSchema.safeParse({
      type: 'contact',
      fullName,
      email,
      phone,
      subject,
      programName: '',
      goal: '',
      message,
    });

    if (!parsed.success) {
      setErrorMsg(
        parsed.error.issues[0]?.message || 'Veuillez vérifier vos champs.'
      );
      return;
    }

    setSubmitting(true);
    const id = generateDocId('msg');
    try {
      await restCreateWithServerTime('contactMessages', id, {
        ...parsed.data,
        status: 'new',
      });
      setSent(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (error) {
      if (isOfflineError(error)) {
        setErrorMsg(
          'Connexion au serveur momentanément indisponible. Vérifiez votre connexion Internet ou contactez-nous par WhatsApp ou e-mail.'
        );
        return;
      }
      setErrorMsg(
        'Le message n’a pas pu être envoyé. Veuillez réessayer ou utiliser notre adresse e-mail.'
      );
      handleFirestoreError(error, OperationType.CREATE, `contactMessages/${id}`);
    } finally {
      setSubmitting(false);
    }
  };

  const fullAddress = `${settings.address}, ${settings.city}`;
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    'Bonjour, je vous contacte depuis votre site Nutrition & Bien-Être.'
  );
  const osmMapUrl =
    'https://www.openstreetmap.org/export/embed.html?bbox=-17.4850%2C14.6720%2C-17.4250%2C14.7180&layer=mapnik&marker=14.6928%2C-17.4467';
  const directionsUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    fullAddress
  )}`;

  return (
    <>
      <SEOHead
        title="Contact – Coordonnées, Horaires & Formulaire"
        description="Contactez le cabinet Nutrition & Bien-Être : adresse, téléphone, e-mail, horaires d'ouverture, carte d'accès et formulaire de contact."
      />

      <section className="bg-[#F6F4EC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#438B62] mb-2">Contact</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24543B] leading-tight">
              Une question ? Écrivez-nous ou rendez-nous visite
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#4D5C54] leading-relaxed">
              Nous sommes à votre écoute pour orienter votre premier rendez-vous
              ou répondre à toute question sur nos accompagnements.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Coordinates + Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#24543B]">
                Coordonnées du cabinet
              </h2>
              <ul className="space-y-4 text-sm text-[#4D5C54]">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#438B62] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-semibold text-[#243029]">Adresse</div>
                    <div>{fullAddress}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#438B62] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-semibold text-[#243029]">Téléphone</div>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="hover:text-[#24543B] tabular-nums"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 text-[#438B62] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-semibold text-[#243029]">E-mail</div>
                    <a
                      href={`mailto:${settings.email}`}
                      className="hover:text-[#24543B] break-all"
                    >
                      {settings.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#438B62] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-semibold text-[#243029]">
                      Horaires d’ouverture
                    </div>
                    <div>{settings.hoursWeek}</div>
                    <div>{settings.hoursSaturday}</div>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#24543B]/10 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 border border-[#24543B]/15 text-[#24543B] text-sm font-medium rounded-lg hover:bg-[#F6F4EC] transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 border border-[#24543B]/15 text-[#24543B] text-sm font-medium rounded-lg hover:bg-[#F6F4EC] transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>

            {/* Map embed with resilient background */}
            <div className="rounded-2xl overflow-hidden border border-[#24543B]/12 bg-[#F6F4EC]">
              <div className="relative w-full h-64 bg-gradient-to-br from-[#F6F4EC] to-[#E2ECE5]">
                <iframe
                  title={`Carte d'accès au cabinet ${settings.cabinetName}`}
                  src={osmMapUrl}
                  loading="lazy"
                  className="w-full h-full border-0 relative z-10"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-[#24543B] text-sm">
                  <MapPin className="w-6 h-6 text-[#438B62] mb-1" />
                  <span className="font-medium">{fullAddress}</span>
                </div>
              </div>
              <div className="px-4 py-3 bg-white flex items-center justify-between text-xs text-[#58665E]">
                <span>{fullAddress}</span>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#438B62] hover:text-[#24543B] whitespace-nowrap"
                >
                  Voir la carte
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F6F4EC] p-7 sm:p-10 rounded-2xl">
              <h2 className="font-display text-2xl font-semibold text-[#24543B] mb-2">
                Envoyer un message
              </h2>
              <p className="text-sm text-[#4D5C54] mb-6">
                Nous répondons généralement sous 24 heures ouvrées.
              </p>

              {sent ? (
                <div className="bg-white p-8 rounded-xl text-center">
                  <CheckCircle2 className="w-11 h-11 text-[#438B62] mx-auto mb-3" />
                  <h3 className="font-display text-xl font-semibold text-[#24543B]">
                    Message envoyé
                  </h3>
                  <p className="mt-2 text-sm text-[#4D5C54]">
                    Merci de nous avoir écrit. Nous reviendrons vers vous très
                    prochainement.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors"
                  >
                    Écrire un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="cnt-name"
                        className="block text-sm font-medium text-[#243029] mb-1.5"
                      >
                        Nom et prénom *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        required
                        maxLength={100}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#24543B]/15 text-sm focus:border-[#438B62] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cnt-email"
                        className="block text-sm font-medium text-[#243029] mb-1.5"
                      >
                        Adresse e-mail *
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        required
                        maxLength={140}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#24543B]/15 text-sm focus:border-[#438B62] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="cnt-phone"
                        className="block text-sm font-medium text-[#243029] mb-1.5"
                      >
                        Téléphone (optionnel)
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        maxLength={30}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#24543B]/15 text-sm focus:border-[#438B62] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cnt-subject"
                        className="block text-sm font-medium text-[#243029] mb-1.5"
                      >
                        Objet *
                      </label>
                      <input
                        id="cnt-subject"
                        type="text"
                        required
                        maxLength={160}
                        placeholder="Ex : Renseignement consultation"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#24543B]/15 text-sm focus:border-[#438B62] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cnt-message"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Votre message *
                    </label>
                    <textarea
                      id="cnt-message"
                      required
                      rows={5}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#24543B]/15 text-sm focus:border-[#438B62] focus:outline-none resize-y"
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
                    className="px-7 py-3 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? 'Envoi en cours…' : 'Envoyer mon message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
