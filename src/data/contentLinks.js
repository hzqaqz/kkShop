import { blogArticles } from './blogArticles';
import { getProduct } from './products';

/**
 * Editorial topic map — drives internal linking between articles and products.
 *
 * `tags` power "related reading"; `products` powers the "recommended product"
 * cards shown at the end of an article. Keep tags small and consistent so the
 * matching stays meaningful.
 */
export const articleTopics = {
  'cat-wont-sleep-in-its-bed': {
    tags: ['cats', 'pet-beds', 'cat-behaviour', 'seasonal'],
    products: ['triangle-cat-bed', 'christmas-pet-bed'],
  },
  'cat-litter-box-smell': {
    tags: ['cats', 'air-purifier', 'air-quality'],
    products: ['mw200'],
  },
  'how-to-stop-cat-scratching-furniture': {
    tags: ['cats', 'cat-scratchers', 'cat-behaviour', 'buying-guide'],
    products: ['woven-sisal-cat-scratcher', 'sisal-cat-scratcher'],
  },
  'how-to-choose-an-air-purifier-for-pets': {
    tags: ['pets', 'air-purifier', 'buying-guide', 'filters'],
    products: ['mw200'],
  },
  'air-purifier-pet-dander-bedroom': {
    tags: ['pets', 'air-purifier', 'allergies'],
    products: ['mw200'],
  },
  'pollen-season-new-zealand-indoor-air': {
    tags: ['allergies', 'air-purifier', 'family'],
    products: ['mw200'],
  },
  'beyond-comfort-humidity-control-indoor-air-quality': {
    tags: ['humidity', 'dehumidifier', 'air-quality'],
    products: ['md001', 'commercial-dehumidifier', 'md002'],
  },
  'focus-on-asset-protection-technical-equipment-selection': {
    tags: ['commercial', 'humidity', 'dehumidifier'],
    products: ['commercial-dehumidifier', 'ceiling-mounted-dehumidifier'],
  },
  'filter-care-everyday-performance': {
    tags: ['air-purifier', 'maintenance'],
    products: ['mw200'],
  },
  'fresher-family-living-room': {
    tags: ['air-purifier', 'family', 'air-quality'],
    products: ['mw200'],
  },
  'overcoming-the-ac-misconception': {
    tags: ['humidity', 'dehumidifier'],
    products: ['md001', 'md002'],
  },
  'property-management-asset-protection': {
    tags: ['commercial', 'humidity', 'mold'],
    products: ['commercial-dehumidifier', 'ceiling-mounted-dehumidifier'],
  },
  'humidity-science-mold-control': {
    tags: ['humidity', 'mold', 'dehumidifier'],
    products: ['md001', 'commercial-dehumidifier', 'md002'],
  },
  'how-humid-air-affects-pets': {
    tags: ['pets', 'humidity'],
    products: ['md001', 'md002'],
  },
  'how-indoor-air-quality-affects-your-pets': {
    tags: ['pets', 'air-purifier'],
    products: ['mw200'],
  },
  'the-air-our-children-breathe': {
    tags: ['family', 'air-purifier', 'air-quality'],
    products: ['mw200', 'commercial-air-purifier'],
  },
  'portable-usb-c-air-purifier': {
    tags: ['allergies', 'air-purifier', 'air-quality'],
    products: ['desktop-air-purifier'],
  },
  'where-to-place-an-air-purifier': {
    tags: ['air-purifier', 'air-quality', 'buying-guide'],
    products: ['mw200', 'commercial-air-purifier', 'desktop-air-purifier'],
  },
  'h13-vs-h12-hepa': {
    tags: ['air-purifier', 'filters', 'buying-guide'],
    products: ['mw200', 'commercial-air-purifier'],
  },
};

function sortDate(article) {
  return article.sortDate ?? article.date ?? '';
}

export function getArticleTopics(slug) {
  return articleTopics[slug] ?? { tags: [], products: [] };
}

/** Newest-first list of every article except `slug`. */
export function getRecentArticles(slug, limit = 3) {
  return [...blogArticles]
    .filter((article) => article.slug !== slug)
    .sort((a, b) => sortDate(b).localeCompare(sortDate(a)))
    .slice(0, limit);
}

/**
 * Related reading: articles sharing the most topic tags with `slug`,
 * falling back to the most recent articles when nothing overlaps.
 */
export function getRelatedArticles(slug, limit = 3) {
  const current = articleTopics[slug];

  if (!current || current.tags.length === 0) {
    return getRecentArticles(slug, limit);
  }

  const scored = blogArticles
    .filter((article) => article.slug !== slug)
    .map((article) => {
      const topics = articleTopics[article.slug];
      const shared = topics ? topics.tags.filter((tag) => current.tags.includes(tag)).length : 0;
      return { article, shared };
    })
    .sort(
      (a, b) => b.shared - a.shared || sortDate(b.article).localeCompare(sortDate(a.article)),
    );

  return scored.slice(0, limit).map((entry) => entry.article);
}

/** Product objects recommended at the end of an article (hidden products excluded). */
export function getArticleProducts(slug, limit = 2) {
  const topics = getArticleTopics(slug);
  return topics.products
    .map((id) => getProduct(id))
    .filter((product) => product && !product.hidden)
    .slice(0, limit);
}

/** Articles that reference a given product id, newest first. */
export function getArticlesForProduct(productId, limit = 3) {
  return [...blogArticles]
    .filter((article) => getArticleTopics(article.slug).products.includes(productId))
    .sort((a, b) => sortDate(b).localeCompare(sortDate(a)))
    .slice(0, limit);
}
