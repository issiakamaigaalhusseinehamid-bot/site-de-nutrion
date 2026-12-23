import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Info } from 'lucide-react';
import { NUTRITION_PROGRAMS } from '../data/seedData';
import { SmartImage } from '../components/SmartImage';
import { SEOHead } from '../components/SEOHead';
import {
  handleFirestoreError,
  isOfflineError,
  OperationType,
} from '../lib/firebase';
import { restCreateWithServerTime } from '../lib/firestoreRest';
import { contactMessageSchema, generateDocId } from '../lib/validation';

export const ProgramsPage: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState(
    NUTRITION_PROGRAMS[0].title
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = contactMessageSchema.safeParse({
      type: 'programme',
      fullName,
      email,
      phone,
      subject: `Demande de programme : ${selectedProgram}`,
      programName: selectedProgram,
      goal: goal || selectedProgram,
      message,
    });

    if (!parsed.success) {
      setErrorMsg(
        parsed.error.issues[0]?.message || 'Veuillez vérifier les champs saisis.'
      );
      return;
    }

    setSubmitting(true);
    const id = generateDocId('prog');
    try {
      await restCreateWithServerTime('contactMessages', id, {
        ...parsed.data,
        status: 'new',
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setGoal('');
      setMessage('');
    } catch (error) {
      if (isOfflineError(error)) {
        setErrorMsg(
          'Connexion au serveur momentanément indisponible. Vérifiez votre connexion Internet ou écrivez-nous sur WhatsApp.'
        );
        return;
      }
      setErrorMsg(
        'Votre demande n’a pas pu être enregistrée pour le moment. Veuillez réessayer ou nous contacter par WhatsApp.'
      );
      handleFirestoreError(error, OperationType.CREATE, `contactMessages/${id}`);
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToForm = (title: string) => {
    setSelectedProgram(title);
    setSubmitted(false);
    const el = document.getElementById('demande-programme');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SEOHead
        title="Programmes alimentaires – Parcours Personnalisés"
        description="Découvrez nos exemples de programmes : équilibre alimentaire, gestion du poids, nutrition sportive et familiale. Demandez un programme sur mesure."
      />

      <section className="bg-[#F6F4EC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Programmes alimentaires
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24543B] leading-tight">
              Des parcours structurés, entièrement adaptables à vos besoins
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#4D5C54] leading-relaxed">
              Les exemples ci-dessous illustrent notre méthode de travail.
              Chaque programme est construit sur mesure après échange et validé
              selon vos besoins individuels.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          {NUTRITION_PROGRAMS.map((program, index) => (
            <article
              key={program.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-16 border-b border-[#24543B]/12 last:border-b-0 last:pb-0"
            >
              <div
                className={`lg:col-span-5 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <SmartImage
                  src={program.imageUrl || ''}
                  alt={program.imageAlt || program.title}
                  ambientFloat
                  floatDelay={index * 0.8}
                  tiltStrength={8}
                  fallbackLabel={program.title}
                  wrapperClassName="w-full aspect-[4/3] rounded-2xl"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="text-xs text-[#58665E] mb-2 tabular-nums">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{program.duration}</span>
                </div>
                <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#24543B]">
                  {program.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#438B62]">
                  {program.audience}
                </p>
                <p className="mt-4 text-sm md:text-base text-[#4D5C54] leading-relaxed">
                  {program.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#243029]">
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#438B62] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 p-5 rounded-xl bg-[#F6F4EC] text-sm">
                  <h3 className="font-display text-xs font-semibold text-[#24543B] mb-3">
                    Exemple indicatif d’une journée type
                  </h3>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[#4D5C54]">
                    <div>
                      <dt className="font-semibold text-[#243029]">
                        Petit-déjeuner
                      </dt>
                      <dd>{program.sampleDay.breakfast}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#243029]">Déjeuner</dt>
                      <dd>{program.sampleDay.lunch}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#243029]">Collation</dt>
                      <dd>{program.sampleDay.snack}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#243029]">Dîner</dt>
                      <dd>{program.sampleDay.dinner}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToForm(program.title)}
                    className="px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors whitespace-nowrap"
                  >
                    Demander ce programme
                  </button>
                  <Link
                    to={`/rendez-vous?service=${encodeURIComponent(program.title)}`}
                    className="text-sm font-semibold text-[#438B62] hover:text-[#24543B] transition-colors"
                  >
                    Ou réserver un bilan
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Personalized program request form */}
      <section id="demande-programme" className="py-16 lg:py-24 bg-[#F6F4EC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Demande personnalisée
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#24543B]">
              Recevoir une proposition de programme adaptée
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#4D5C54]">
              Décrivez vos objectifs et contraintes alimentaires : nous vous
              recontactons pour valider la formule la plus pertinente.
            </p>
          </div>

          <div className="bg-white p-7 sm:p-10 rounded-2xl border border-[#24543B]/10">
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-[#438B62] mx-auto mb-4" />
                <h3 className="font-display text-2xl font-semibold text-[#24543B]">
                  Demande enregistrée
                </h3>
                <p className="mt-2 text-sm text-[#4D5C54] max-w-md mx-auto leading-relaxed">
                  Merci pour votre confiance. Notre cabinet étudie votre demande
                  pour « {selectedProgram} » et vous répondra rapidement par
                  e-mail.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="prog-name"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Nom et prénom *
                    </label>
                    <input
                      id="prog-name"
                      type="text"
                      required
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prog-email"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Adresse e-mail *
                    </label>
                    <input
                      id="prog-email"
                      type="email"
                      required
                      maxLength={140}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="prog-phone"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Téléphone (optionnel)
                    </label>
                    <input
                      id="prog-phone"
                      type="tel"
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prog-select"
                      className="block text-sm font-medium text-[#243029] mb-1.5"
                    >
                      Programme souhaité *
                    </label>
                    <select
                      id="prog-select"
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm bg-white focus:border-[#438B62] focus:outline-none"
                    >
                      {NUTRITION_PROGRAMS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      <option value="Autre accompagnement sur mesure">
                        Autre accompagnement sur mesure
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prog-goal"
                    className="block text-sm font-medium text-[#243029] mb-1.5"
                  >
                    Objectif principal
                  </label>
                  <input
                    id="prog-goal"
                    type="text"
                    maxLength={200}
                    placeholder="Ex : retrouver de l’énergie, équilibrer les plats familiaux, préparer un match…"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prog-message"
                    className="block text-sm font-medium text-[#243029] mb-1.5"
                  >
                    Vos habitudes, préférences ou contraintes *
                  </label>
                  <textarea
                    id="prog-message"
                    required
                    rows={4}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez vos horaires, allergies éventuelles, rythme sportif ou attentes particulières…"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#24543B]/20 text-sm focus:border-[#438B62] focus:outline-none resize-y"
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-red-700 bg-red-50 px-4 py-2.5 rounded-lg">
                    {errorMsg}
                  </p>
                )}

                <div className="flex items-start gap-2.5 text-xs text-[#58665E]">
                  <Info
                    className="w-4 h-4 text-[#438B62] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Les programmes alimentaires sont personnalisés et validés
                    par un professionnel qualifié lorsque nécessaire. Vos données
                    restent strictement confidentielles.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-7 py-3 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] disabled:opacity-60 transition-colors"
                >
                  {submitting
                    ? 'Envoi en cours…'
                    : 'Envoyer ma demande de programme'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
