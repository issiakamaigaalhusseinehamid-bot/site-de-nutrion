import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SEOHead } from '../components/SEOHead';

export const ServicesPage: React.FC = () => {
  const { services } = useSiteData();

  return (
    <>
      <SEOHead
        title="Nos services – Consultations & Accompagnements Nutritionnels"
        description="Découvrez nos 9 prestations : consultation individuelle, bilan nutritionnel, perte ou prise de poids, nutrition sportive, familiale et grossesse."
      />

      <section className="bg-[#F6F4EC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Nos services
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24543B] leading-tight">
              Des prestations nutritionnelles adaptées à chaque étape de la vie
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#4D5C54] leading-relaxed">
              Que vous souhaitiez améliorer votre équilibre quotidien, atteindre
              un objectif sportif ou accompagner l’alimentation de votre
              famille, nous vous proposons un cadre clair et bienveillant.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="divide-y divide-[#24543B]/12">
            {services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5">
                  <div className="text-xs text-[#58665E] mb-2 tabular-nums">
                    <span>{String(service.order).padStart(2, '0')}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{service.duration}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{service.format}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#24543B] leading-snug">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm font-medium text-[#438B62]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm md:text-base text-[#4D5C54] leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-5">
                    <h3 className="font-display text-xs font-semibold text-[#24543B] mb-2.5">
                      Objectifs de l’accompagnement
                    </h3>
                    <ul className="space-y-2 text-sm text-[#243029]">
                      {service.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#438B62] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    to={`/rendez-vous?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors whitespace-nowrap"
                  >
                    Prendre rendez-vous
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Medical disclaimer */}
          <div className="mt-16 p-6 md:p-8 rounded-2xl bg-[#F6F4EC] border border-[#24543B]/10 flex flex-col sm:flex-row gap-4 items-start">
            <Info
              className="w-5 h-5 text-[#438B62] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-sm text-[#4D5C54] leading-relaxed">
              <strong className="text-[#24543B] font-semibold">
                Information importante :
              </strong>{' '}
              les accompagnements et conseils nutritionnels proposés par le
              cabinet ne remplacent en aucun cas un diagnostic ou un suivi
              médical lorsque celui-ci est nécessaire. En cas de pathologie, de
              traitement en cours ou de grossesse à risque, un avis médical
              préalable est recommandé.
            </div>
          </div>

          <div className="mt-14 text-center">
            <p className="text-base text-[#4D5C54] mb-5">
              Vous hésitez entre deux formats d’accompagnement ?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#24543B] hover:text-[#438B62] transition-colors"
            >
              Écrire au cabinet pour être orienté
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
