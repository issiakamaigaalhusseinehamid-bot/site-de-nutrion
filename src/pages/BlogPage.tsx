import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { ARTICLE_CATEGORIES } from '../types/models';
import { SmartImage } from '../components/SmartImage';
import { SEOHead } from '../components/SEOHead';
import { formatTimestamp } from '../lib/validation';

export const BlogPage: React.FC = () => {
  const { articles } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('Toutes');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchCategory =
        selectedCategory === 'Toutes' || art.category === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        art.content.toLowerCase().includes(q)
      );
    });
  }, [articles, selectedCategory, searchQuery]);

  const categories = ['Toutes', ...ARTICLE_CATEGORIES];

  return (
    <>
      <SEOHead
        title="Conseils nutritionnels – Articles & Guides Pratiques"
        description="Explorez nos articles sur l'alimentation équilibrée, l'hydratation, la nutrition sportive, les enfants et les erreurs alimentaires à éviter."
      />

      <section className="bg-[#F6F4EC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#438B62] mb-2">
              Conseils nutritionnels
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24543B] leading-tight">
              Comprendre les bases d’une alimentation saine au quotidien
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#4D5C54] leading-relaxed">
              Guides pratiques, repères clairs et réponses aux questions les
              plus fréquentes sur la nutrition, l’hydratation et le bien-être.
            </p>
          </div>

          <div className="mt-10 max-w-xl relative">
            <Search
              className="w-4 h-4 text-[#58665E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un article (ex : hydratation, sport, enfants…)"
              aria-label="Rechercher un article"
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-[#24543B]/15 text-sm text-[#243029] placeholder:text-[#7B8880] focus:border-[#438B62] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Effacer la recherche"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#58665E] hover:text-[#24543B]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            className="mt-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrer par catégorie"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#24543B] text-white'
                      : 'bg-white text-[#4D5C54] border border-[#24543B]/10 hover:text-[#24543B] hover:border-[#24543B]/25'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8 text-sm text-[#58665E]">
            <span className="tabular-nums">
              {filteredArticles.length}{' '}
              {filteredArticles.length > 1 ? 'articles trouvés' : 'article trouvé'}
            </span>
            {(selectedCategory !== 'Toutes' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Toutes');
                  setSearchQuery('');
                }}
                className="font-medium text-[#438B62] hover:text-[#24543B] transition-colors"
              >
                Réinitialiser les filtres
              </button>
            )}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-[#F6F4EC] rounded-2xl p-12 text-center">
              <h2 className="font-display text-xl font-semibold text-[#24543B]">
                Aucun article ne correspond à votre recherche
              </h2>
              <p className="mt-2 text-sm text-[#58665E]">
                Essayez un autre mot-clé ou parcourez l’ensemble des catégories
                nutritionnelles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Toutes');
                  setSearchQuery('');
                }}
                className="mt-6 px-5 py-2.5 bg-[#24543B] text-white text-sm font-medium rounded-lg hover:bg-[#438B62] transition-colors"
              >
                Afficher tous les articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredArticles.map((article, idx) => (
                <article key={article.id} className="group flex flex-col h-full">
                  <Link
                    to={`/conseils/${article.slug}`}
                    className="block mb-4"
                  >
                    <SmartImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      ambientFloat={idx < 3}
                      floatDelay={idx * 0.7}
                      tiltStrength={8}
                      fallbackLabel={article.category}
                      wrapperClassName="w-full aspect-[4/3] rounded-2xl"
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="text-xs text-[#58665E] mb-2">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{article.readTime}</span>
                    {article.createdAt && (
                      <>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{formatTimestamp(article.createdAt)}</span>
                      </>
                    )}
                  </div>
                  <Link to={`/conseils/${article.slug}`}>
                    <h2 className="font-display text-xl font-semibold text-[#24543B] group-hover:text-[#438B62] transition-colors leading-snug">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="mt-2.5 text-sm text-[#4D5C54] leading-relaxed flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#24543B]/8">
                    <Link
                      to={`/conseils/${article.slug}`}
                      className="text-sm font-semibold text-[#438B62] hover:text-[#24543B] transition-colors"
                    >
                      Lire l’article
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
