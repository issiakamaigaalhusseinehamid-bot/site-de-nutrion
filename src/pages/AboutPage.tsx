import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { MEDIA_ASSETS } from '../data/seedData';
import { SmartImage } from '../components/SmartImage';
import { SEOHead } from '../components/SEOHead';

const VALUES = [
  {
    title: 'Bienveillance',
    text: 'Un accueil respectueux, sans culpabilisation ni injonctions alimentaires rigides.',
  },
  {
    title: 'Rigueur scientifique',
    text: 'Des recommandations actualisées, claires et adaptées aux connaissances reconnues.',
  },
  {
    title: 'Personnalisation',
    text: 'Votre culture, vos horaires, votre budget et vos goûts guident chaque proposition.',
  },
  {
    title: 'Autonomie durable',
    text: 'Nous vous transmettons les clés pour rester libre et confiant dans vos choix alimentaires.',
  },
];

const METHOD_STEPS = [
  {
    step: '01',
    title: 'Écoute et bilan initial',
    text: 'Analyse détaillée de vos habitudes alimentaires, de votre rythme de vie, de votre sommeil et de vos attentes prioritaires.',
  },
  {
    step: '02',
    title: 'Plan d’action personnalisé',
    text: 'Définition d’objectifs atteignables et remise de repères concrets, idées de repas et astuces d’organisation.',
  },
  {
    step: '03',
    title: 'Mise en pratique progressive',
    text: 'Intégration douce des nouvelles habitudes dans votre quotidien, avec des ajustements réalistes semaine après semaine.',
  },
  {
    step: '04',
    title: 'Suivi et consolidation',
    text: 'Évaluation de vos progrès, levée des freins éventuels et stabilisation durable de vos acquis.',
  },
];

const QUALIFICATIONS = [
  'Diplôme d’État en Diététique et Nutrition Humaine',
  'Spécialisation en nutrition du sportif et récupération musculaire',
  'Formation continue en nutrition pédiatrique, familiale et périnatale',
  'Approche comportementale centrée sur la faim et la satiété',
];

export const AboutPage: React.FC = () => {
  const { settings } = useSiteData();

  return (
    <>
      <SEOHead
        title="À propos – Notre cabinet de conseil en nutrition"
        description="Découvrez la mission, les valeurs, le parcours et la méthodologie d'accompagnement de votre cabinet Nutrition & Bien-Être."
      />

      {/* Intro */}
      <section className="bg-[#F6F4EC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#438B62] mb-2">
                À propos du cabinet
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24543B] leading-tight">
                Une nutrition humaine, accessible et fondée sur la confiance
              </h1>
              <p className="mt-6 text-base md:text-lg text-[#4D5C54] leading-relaxed">
                Le cabinet <strong>{settings.cabinetName}</strong> a été pensé
                comme un lieu d’écoute sereine où chacun peut poser ses questions
                sans tabou et construire une relation apaisée avec son
                alimentation.
              </p>
              <p className="mt-4 text-base text-[#4D5C54] leading-relaxed">
                En consultation au cabinet ou à distance,{' '}
                <strong>{settings.practitionerName}</strong> accompagne les
                particuliers, les familles, les sportifs et les futures mamans
                en valorisant toute la richesse des aliments locaux et de nos
                traditions culinaires.
              </p>
            </div>
            <div className="lg:col-span-5">
              <SmartImage
                src={MEDIA_ASSETS.nutritionistPortrait}
                alt={`Portrait professionnel de ${settings.practitionerName}`}
                loading="eager"
                ambientFloat
                tiltStrength={9}
                fallbackLabel={settings.practitionerName}
                wrapperClassName="w-full aspect-[3/4] rounded-2xl max-w-md mx-auto lg:ml-auto"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div className="pt-6 border-t border-[#24543B]/20">
            <h2 className="font-display text-2xl font-semibold text-[#24543B]">
              Notre mission
            </h2>
            <p className="mt-4 text-base text-[#4D5C54] leading-relaxed">
              Rendre l’équilibre alimentaire simple, concret et adapté à la vraie
              vie. Nous aidons chaque personne à comprendre son corps, à mieux
              choisir ses aliments et à retrouver de l’énergie au quotidien sans
              recourir aux régimes extrêmes.
            </p>
          </div>
          <div className="pt-6 border-t border-[#24543B]/20">
            <h2 className="font-display text-2xl font-semibold text-[#24543B]">
              Notre vision
            </h2>
            <p className="mt-4 text-base text-[#4D5C54] leading-relaxed">
              Faire de la prévention nutritionnelle un pilier accessible de la
              santé de demain : « {settings.tagline} ». Une approche éducative
              et chaleureuse qui profite aussi bien à l’individu qu’à sa famille.
            </p>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 bg-[#F6F4EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Valeurs professionnelles
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#24543B]">
              Les principes qui guident chaque consultation
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white p-7 rounded-2xl border border-[#24543B]/8"
              >
                <h3 className="font-display text-lg font-semibold text-[#24543B]">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parcours & Qualifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Parcours &amp; qualifications
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#24543B]">
              {settings.practitionerName}
            </h2>
            <p className="mt-1 text-sm text-[#58665E]">
              {settings.practitionerTitle}
            </p>
            <p className="mt-5 text-base text-[#4D5C54] leading-relaxed">
              Passionnée par le lien entre alimentation, énergie et équilibre de
              vie, j’ai exercé en structure de prévention santé avant d’ouvrir le
              cabinet {settings.cabinetName}. Je poursuis régulièrement ma
              formation afin d’offrir un accompagnement rigoureux et actualisé.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#243029]">
              {QUALIFICATIONS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#438B62] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#F6F4EC] p-8 rounded-2xl">
            <h3 className="font-display text-xl font-semibold text-[#24543B]">
              Notre engagement envers vous
            </h3>
            <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">
              Nous nous engageons à respecter la confidentialité de vos
              échanges, à ne jamais recommander de solutions miracles ou de
              compléments inutiles, et à collaborer avec votre médecin traitant
              ou vos spécialistes dès qu’une situation clinique le nécessite.
            </p>
            <p className="mt-4 text-xs text-[#58665E] leading-relaxed">
              Les accompagnements proposés au cabinet relèvent du conseil et de
              la prévention nutritionnelle et ne se substituent pas à un suivi
              médical.
            </p>
          </div>
        </div>
      </section>

      {/* Méthodologie */}
      <section className="py-20 bg-[#24543B] text-[#F6F4EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#EBA45B] mb-2">
              Méthodologie d’accompagnement
            </p>
            <h2 className="font-display text-3xl font-semibold text-white">
              Quatre étapes claires pour des résultats durables
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {METHOD_STEPS.map((item) => (
              <div key={item.step} className="pt-5 border-t border-white/20">
                <span className="font-display text-sm font-semibold text-[#EBA45B] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#DCE8DF] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              to="/rendez-vous"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EBA45B] text-[#1B3F2C] text-sm font-semibold rounded-lg hover:bg-[#f0b474] transition-colors whitespace-nowrap"
            >
              Réserver un premier bilan
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
