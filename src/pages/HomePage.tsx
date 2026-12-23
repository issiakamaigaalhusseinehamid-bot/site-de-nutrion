import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Star } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { MEDIA_ASSETS } from '../data/seedData';
import { SmartImage } from '../components/SmartImage';
import { SEOHead } from '../components/SEOHead';

const EXPERTISE_AREAS = [
  {
    index: '01',
    title: 'Équilibre & santé durable',
    text: 'Construire des repères alimentaires clairs, adaptés à votre rythme et à vos préférences culturelles et familiales.',
  },
  {
    index: '02',
    title: 'Gestion du poids bienveillante',
    text: 'Accompagner la perte ou la prise de poids de manière progressive, sans restriction ni frustration durable.',
  },
  {
    index: '03',
    title: 'Performance sportive',
    text: 'Optimiser l’énergie avant l’effort, l’hydratation et la récupération musculaire pour sportifs amateurs et confirmés.',
  },
  {
    index: '04',
    title: 'Famille, enfance & maternité',
    text: 'Soutenir les besoins nutritionnels à chaque étape clé de la vie, de la grossesse à l’éducation alimentaire des enfants.',
  },
];

const REASONS = [
  {
    title: 'Une écoute sans jugement',
    text: 'Chaque parcours alimentaire est unique. Nous partons de votre réalité quotidienne, jamais d’un modèle rigide.',
  },
  {
    title: 'Des recommandations fondées sur la science',
    text: 'Tous nos conseils s’appuient sur les données nutritionnelles actualisées et les bonnes pratiques diététiques.',
  },
  {
    title: 'Des outils simples et concrets',
    text: 'Listes de courses, repères visuels, idées de repas rapides et fiches pratiques pour gagner en autonomie.',
  },
  {
    title: 'Un suivi humain et flexible',
    text: 'Consultations au cabinet, en visioconférence ou par téléphone, avec des ajustements réguliers selon votre évolution.',
  },
];

export const HomePage: React.FC = () => {
  const { settings, services, articles, testimonials } = useSiteData();

  const mainServices = services.slice(0, 6);
  const featuredArticles = articles.filter((a) => a.featured).slice(0, 3);
  const displayedArticles =
    featuredArticles.length >= 3 ? featuredArticles : articles.slice(0, 3);

  return (
    <>
      <SEOHead
        title="Accueil – Conseil en Nutrition & Équilibre Alimentaire"
        description="Bien manger aujourd'hui pour mieux vivre demain. Prenez soin de votre santé grâce à un accompagnement nutritionnel personnalisé."
      />

      {/* Hero Section */}
      <section className="relative bg-[#F6F4EC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#438B62] mb-4">
                {settings.tagline}
              </p>
              <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.12] tracking-tight text-[#24543B]">
                Prenez soin de votre santé grâce à une alimentation équilibrée
              </h1>
              <p className="mt-6 text-base md:text-lg text-[#4D5C54] leading-relaxed max-w-xl">
                Notre cabinet vous accompagne avec bienveillance vers des
                habitudes alimentaires durables, adaptées à votre mode de vie, à
                vos objectifs et au plaisir de manger chaque jour.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/rendez-vous"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] transition-colors whitespace-nowrap"
                >
                  Prendre rendez-vous
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/conseils"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-white text-[#24543B] border border-[#24543B]/20 text-sm font-semibold rounded-lg hover:bg-[#ECE8DA]/60 transition-colors whitespace-nowrap"
                >
                  Découvrir nos conseils
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmartImage
                src={MEDIA_ASSETS.heroBowl}
                alt="Bol alimentaire équilibré africain avec fonio, poisson grillé, banane plantain rôtie, avocat, mangue et eau infusée"
                loading="eager"
                ambientFloat
                tiltStrength={9}
                fallbackLabel="Alimentation africaine équilibrée et de saison"
                wrapperClassName="w-full h-72 sm:h-96 lg:h-full lg:min-h-[460px] rounded-2xl"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 4-column key highlights strip */}
          <div className="mt-12 pt-8 border-t border-[#24543B]/12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <div className="font-display text-2xl font-semibold text-[#24543B] tabular-nums">
                9 prestations
              </div>
              <p className="mt-1 text-sm text-[#58665E]">
                De l’équilibre général à la nutrition sportive
              </p>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[#24543B]">
                100 % sur mesure
              </div>
              <p className="mt-1 text-sm text-[#58665E]">
                Adapté à vos goûts, budget et emploi du temps
              </p>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[#24543B]">
                3 formats
              </div>
              <p className="mt-1 text-sm text-[#58665E]">
                Au cabinet, en visioconférence ou par téléphone
              </p>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[#24543B]">
                Suivi continu
              </div>
              <p className="mt-1 text-sm text-[#58665E]">
                Des bilans réguliers pour ancrer vos résultats
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Présentation du cabinet */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <SmartImage
                src={MEDIA_ASSETS.nutritionistPortrait}
                alt={`Portrait de ${settings.practitionerName}, ${settings.practitionerTitle}`}
                ambientFloat
                floatDelay={1.2}
                tiltStrength={8}
                fallbackLabel={settings.practitionerName}
                wrapperClassName="w-full aspect-[3/4] rounded-2xl max-w-md mx-auto lg:mx-0"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#438B62] mb-2">
                Présentation du cabinet
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#24543B] leading-tight">
                Un accompagnement humain, clair et ancré dans votre quotidien
              </h2>
              <p className="mt-5 text-base text-[#4D5C54] leading-relaxed">
                Dirigé par <strong>{settings.practitionerName}</strong>,{' '}
                {settings.practitionerTitle.toLowerCase()}, le cabinet{' '}
                {settings.cabinetName} accueille adultes, sportifs, familles et
                futures mamans dans un cadre apaisant et confidentiel.
              </p>
              <p className="mt-4 text-base text-[#4D5C54] leading-relaxed">
                Notre conviction est simple : une alimentation bénéfique pour la
                santé doit rester accessible, savoureuse et facile à organiser.
                Nous remplaçons les interdits rigides par une compréhension
                concrète de vos besoins.
              </p>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#243029]">
                {[
                  'Bilans complets et objectifs réalistes',
                  'Menus de saison modulables',
                  'Approche respectueuse de la satiété',
                  'Pédagogie alimentaire pour toute la famille',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#438B62] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/a-propos"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#24543B] hover:text-[#438B62] transition-colors"
                >
                  Découvrir le cabinet et notre méthodologie
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domaines d'expertise */}
      <section className="py-20 bg-[#F6F4EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Nos domaines d’expertise
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#24543B]">
              Des réponses concrètes à chaque objectif de santé
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXPERTISE_AREAS.map((area) => (
              <div
                key={area.index}
                className="pt-6 border-t border-[#24543B]/20 flex flex-col"
              >
                <span className="font-display text-sm font-semibold text-[#EBA45B] tabular-nums">
                  {area.index}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#24543B]">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4D5C54] leading-relaxed">
                  {area.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services principaux */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#438B62] mb-2">
                Nos services principaux
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#24543B]">
                Un accompagnement adapté à votre situation
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#24543B] hover:text-[#438B62] transition-colors whitespace-nowrap shrink-0"
            >
              Voir les {services.length} prestations
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainServices.map((service) => (
              <article
                key={service.id}
                className="p-7 rounded-2xl border border-[#24543B]/10 bg-white flex flex-col h-full hover:border-[#438B62]/40 transition-colors"
              >
                <div className="text-xs text-[#58665E] mb-3">
                  <span>{String(service.order).padStart(2, '0')}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{service.duration}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#24543B] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed flex-1">
                  {service.shortDescription}
                </p>
                <div className="mt-6 pt-4 border-t border-[#24543B]/8 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#58665E]">{service.format}</span>
                  <Link
                    to={`/rendez-vous?service=${encodeURIComponent(service.title)}`}
                    className="text-sm font-semibold text-[#438B62] hover:text-[#24543B] transition-colors whitespace-nowrap"
                  >
                    Réserver
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 bg-[#24543B] text-[#F6F4EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#EBA45B] mb-2">
                Pourquoi nous choisir
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-white leading-tight">
                Une méthode sérieuse, chaleureuse et pensée pour durer
              </h2>
              <p className="mt-4 text-sm md:text-base text-[#DCE8DF] leading-relaxed">
                L’alimentation influence directement votre énergie, votre
                sommeil et votre confort digestif. Nous avançons étape par étape
                à votre rythme.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {REASONS.map((item) => (
                <div key={item.title} className="pt-5 border-t border-white/20">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#DCE8DF] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Conseils nutritionnels */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#438B62] mb-2">
                Conseils nutritionnels
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#24543B]">
                Des lectures pratiques pour mieux comprendre votre assiette
              </h2>
            </div>
            <Link
              to="/conseils"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#24543B] hover:text-[#438B62] transition-colors whitespace-nowrap shrink-0"
            >
              Tous les articles
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayedArticles.map((article, idx) => (
              <Link
                key={article.id}
                to={`/conseils/${article.slug}`}
                className="group flex flex-col h-full"
              >
                <SmartImage
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  ambientFloat
                  floatDelay={idx * 0.9}
                  tiltStrength={8}
                  fallbackLabel={article.category}
                  wrapperClassName="w-full aspect-[4/3] rounded-2xl mb-4"
                  className="w-full h-full object-cover"
                />
                <div className="text-xs text-[#58665E] mb-2">
                  <span>{article.category}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{article.readTime} de lecture</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#24543B] group-hover:text-[#438B62] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-[#4D5C54] leading-relaxed flex-1">
                  {article.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 bg-[#F6F4EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Témoignages des clients
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#24543B]">
              Ils ont retrouvé sérénité et équilibre alimentaire
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((item) => (
              <figure
                key={item.id}
                className="bg-white p-8 rounded-2xl border border-[#24543B]/8 flex flex-col justify-between h-full"
              >
                <div>
                  <div
                    className="flex items-center gap-1 mb-4 text-[#EBA45B]"
                    aria-label={`Note de ${item.rating} sur 5`}
                  >
                    {Array.from({ length: Math.min(5, Math.max(1, item.rating)) }).map(
                      (_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-current"
                          aria-hidden="true"
                        />
                      )
                    )}
                  </div>
                  <blockquote className="text-base text-[#243029] leading-relaxed">
                    « {item.quote} »
                  </blockquote>
                </div>
                <figcaption className="mt-6 pt-4 border-t border-[#24543B]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="font-display text-sm font-semibold text-[#24543B]">
                      {item.authorName}
                    </div>
                    <div className="text-xs text-[#58665E]">{item.role}</div>
                  </div>
                  {item.outcome && (
                    <span className="text-xs font-medium text-[#438B62]">
                      {item.outcome}
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-sm font-medium text-[#438B62] mb-2">
            Prêt à commencer ?
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#24543B]">
            Faisons le point ensemble sur vos objectifs nutritionnels
          </h2>
          <p className="mt-4 text-base text-[#4D5C54] max-w-2xl mx-auto leading-relaxed">
            Choisissez le créneau et le format qui vous conviennent le mieux.
            Nous vous confirmons votre demande rapidement par e-mail ou
            téléphone.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/rendez-vous"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#24543B] text-white text-sm font-semibold rounded-lg hover:bg-[#438B62] transition-colors whitespace-nowrap"
            >
              Prendre rendez-vous
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/programmes"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#F6F4EC] text-[#24543B] text-sm font-semibold rounded-lg hover:bg-[#ECE8DA] transition-colors whitespace-nowrap"
            >
              Découvrir nos programmes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
