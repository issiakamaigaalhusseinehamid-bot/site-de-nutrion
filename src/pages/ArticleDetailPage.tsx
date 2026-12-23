import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Share2 } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SmartImage } from '../components/SmartImage';
import { ArticleContent } from '../components/ArticleContent';
import { SEOHead } from '../components/SEOHead';
import { formatTimestamp } from '../lib/validation';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { articles } = useSiteData();
  const [copied, setCopied] = useState(false);

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-24 text-center">
        <SEOHead
          title="Article introuvable"
          description="L'article demandé n'est pas disponible."
        />
        <h1 className="font-display text-3xl font-semibold text-[#24543B]">
          Article introuvable
        </h1>
        <p className="mt-3 text-[#58665E]">
          Cet article a peut-être été déplacé ou n’est plus publié.
        </p>
        <Link
          to="/conseils"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux conseils
        </Link>
      </div>
    );
  }

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : '';
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const related = articles
    .filter((a) => a.id !== article.id)
    .sort((a, b) =>
      a.category === article.category ? -1 : b.category === article.category ? 1 : 0
    )
    .slice(0, 3);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SEOHead title={article.title} description={article.excerpt} />

      <article className="bg-white">
        <div className="bg-[#F6F4EC] py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <Link
              to="/conseils"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#438B62] hover:text-[#24543B] transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Tous les conseils nutritionnels
            </Link>

            <div className="text-xs text-[#58665E] mb-3">
              <span>{article.category}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{article.readTime} de lecture</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>Par {article.authorName}</span>
              {article.createdAt && (
                <>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{formatTimestamp(article.createdAt)}</span>
                </>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#24543B] leading-tight">
              {article.title}
            </h1>
            <p className="mt-4 text-base md:text-lg text-[#4D5C54] leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-5 sm:px-8 -mt-2 pt-8 pb-16">
          <SmartImage
            src={article.imageUrl}
            alt={article.imageAlt}
            loading="eager"
            ambientFloat
            tiltStrength={6}
            fallbackLabel={article.category}
            wrapperClassName="w-full aspect-[16/9] rounded-2xl mb-10"
            className="w-full h-full object-cover"
          />

          <ArticleContent content={article.content} />

          {/* Social Share Bar */}
          <div className="mt-12 pt-8 border-t border-[#24543B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#24543B]">
              <Share2 className="w-4 h-4 text-[#438B62]" aria-hidden="true" />
              <span>Partager cet article</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg border border-[#24543B]/15 text-[#24543B] hover:bg-[#F6F4EC] transition-colors"
              >
                Facebook
              </a>
              <a
                href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg border border-[#24543B]/15 text-[#24543B] hover:bg-[#F6F4EC] transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg border border-[#24543B]/15 text-[#24543B] hover:bg-[#F6F4EC] transition-colors"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F6F4EC] text-[#24543B] hover:bg-[#ECE8DA] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#438B62]" />
                    Lien copié
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copier le lien
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Consultation CTA */}
          <div className="mt-12 p-8 rounded-2xl bg-[#24543B] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-semibold">
                Besoin d’un accompagnement personnalisé ?
              </h2>
              <p className="mt-1.5 text-sm text-[#DCE8DF]">
                Nous adaptons ces repères à votre situation lors d’un bilan
                nutritionnel individuel.
              </p>
            </div>
            <Link
              to="/rendez-vous"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#EBA45B] text-[#1B3F2C] text-sm font-semibold rounded-lg hover:bg-[#f0b474] transition-colors whitespace-nowrap shrink-0"
            >
              Prendre rendez-vous
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-16 bg-[#F6F4EC]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <h2 className="font-display text-2xl font-semibold text-[#24543B] mb-8">
              À lire également
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/conseils/${item.slug}`}
                  className="group flex flex-col"
                >
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    tiltStrength={8}
                    fallbackLabel={item.category}
                    wrapperClassName="w-full aspect-[4/3] rounded-2xl mb-3"
                    className="w-full h-full object-cover"
                  />
                  <div className="text-xs text-[#58665E] mb-1">
                    {item.category} · {item.readTime}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#24543B] group-hover:text-[#438B62] transition-colors leading-snug">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
