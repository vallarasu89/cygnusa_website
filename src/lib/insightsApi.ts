import { INSIGHTS, InsightItem, InsightKeyAreaItem } from '@/data/insights';
import { MegaMenuCategory, NAVIGATION_DATA } from '@/data/navigation';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) || 'http://localhost:3000/api/v1';
const API_ORIGIN = API_BASE.replace(/\/api\/v\d+\/?$/, '');

export interface ApiInsightCategory {
  categoryId: number;
  slug: string;
  name: string;
  heading: string | null;
  subHeading: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface ApiInsightRecord {
  insightId: number;
  categoryId: number;
  category?: ApiInsightCategory;
  slug: string;
  menuTitle: string | null;
  title: string;
  subHeading: string | null;
  bannerEyebrow: string | null;
  excerpt: string;
  content: string;
  bodyParagraphs?: string[];
  keyAreasHeading?: string | null;
  keyAreasItems?: InsightKeyAreaItem[];
  author: string;
  readTime: string | null;
  publishedDate: string | null;
  imageUrl: string | null;
  tags: string[];
  isFeatured: boolean;
  isPublished: boolean;
}

export function resolveInsightAssetUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  return `${API_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

export function mapApiInsightToItem(record: ApiInsightRecord): InsightItem {
  return {
    id: `ins-${record.insightId}`,
    slug: record.slug,
    menuTitle: record.menuTitle || record.title,
    title: record.title,
    subHeading: record.subHeading,
    bannerEyebrow: record.bannerEyebrow,
    category: record.category?.name || 'Article',
    categorySlug: record.category?.slug,
    readTime: record.readTime || '5 min read',
    publishedDate: record.publishedDate || '',
    imageUrl: resolveInsightAssetUrl(record.imageUrl),
    excerpt: record.excerpt,
    content: record.content,
    bodyParagraphs: Array.isArray(record.bodyParagraphs) ? record.bodyParagraphs : [],
    keyAreasHeading: record.keyAreasHeading || null,
    keyAreasItems: Array.isArray(record.keyAreasItems) ? record.keyAreasItems : [],
    author: record.author,
    tags: Array.isArray(record.tags) ? record.tags : [],
    isFeatured: record.isFeatured,
  };
}

let cachedCategories: ApiInsightCategory[] | null = null;
let cachedInsights: InsightItem[] | null = null;
let inflightPromise: Promise<{ categories: ApiInsightCategory[]; insights: InsightItem[] }> | null = null;

export async function fetchDynamicInsightsData(forceRefresh = false): Promise<{
  categories: ApiInsightCategory[];
  insights: InsightItem[];
}> {
  if (!forceRefresh && cachedCategories && cachedInsights) {
    return { categories: cachedCategories, insights: cachedInsights };
  }
  if (!forceRefresh && inflightPromise) {
    return inflightPromise;
  }

  inflightPromise = (async () => {
    try {
      const [catRes, insRes] = await Promise.all([
        fetch(`${API_BASE}/insights/categories`),
        fetch(`${API_BASE}/insights?limit=100`),
      ]);
      if (!catRes.ok || !insRes.ok) {
        throw new Error('Failed to fetch insights data');
      }
      const categories = (await catRes.json()) as ApiInsightCategory[];
      const insightsPage = (await insRes.json()) as { items?: ApiInsightRecord[] };
      const mapped = Array.isArray(insightsPage?.items)
        ? insightsPage.items.map(mapApiInsightToItem)
        : INSIGHTS;

      cachedCategories = categories;
      cachedInsights = mapped.length > 0 ? mapped : INSIGHTS;
      return { categories: cachedCategories, insights: cachedInsights };
    } catch {
      return { categories: [], insights: INSIGHTS };
    } finally {
      inflightPromise = null;
    }
  })();

  return inflightPromise;
}

export async function fetchDynamicInsightBySlug(slug: string): Promise<InsightItem | undefined> {
  try {
    const res = await fetch(`${API_BASE}/insights/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const record = (await res.json()) as ApiInsightRecord;
      return mapApiInsightToItem(record);
    }
  } catch {
    // fallback below
  }
  return INSIGHTS.find((i) => i.slug === slug);
}

export function buildDynamicInsightsMegaMenuCategories(
  apiCategories: ApiInsightCategory[],
  insights: InsightItem[],
): MegaMenuCategory[] {
  const staticInsightsNav = NAVIGATION_DATA.find((n) => n.id === 'insights')?.categories || [];
  if (apiCategories.length === 0) {
    return staticInsightsNav;
  }

  return apiCategories.map((cat) => {
    const staticFallback = staticInsightsNav.find(
      (s) => s.id === cat.slug || s.title.toLowerCase() === cat.name.toLowerCase(),
    );

    const matchingInsights = insights.filter(
      (ins) =>
        ins.categorySlug === cat.slug || ins.category.toLowerCase() === cat.name.toLowerCase(),
    );

    const dynamicLinks = matchingInsights.map((ins) => ({
      title: ins.menuTitle || ins.title,
      description: ins.subHeading || ins.excerpt,
      href: `/insights/${ins.slug}`,
    }));

    const featuredInsight = matchingInsights.find((i) => i.isFeatured) || matchingInsights[0];

    return {
      id: cat.slug,
      title: cat.name,
      heading: cat.heading || staticFallback?.heading || cat.name,
      description: cat.subHeading || staticFallback?.description || '',
      links: dynamicLinks.length > 0 ? dynamicLinks : staticFallback?.links || [],
      featureCard: staticFallback?.featureCard
        ? {
            ...staticFallback.featureCard,
            ...(featuredInsight?.imageUrl ? { image: featuredInsight.imageUrl } : {}),
          }
        : {
            title: featuredInsight?.menuTitle || cat.name,
            description:
              featuredInsight?.subHeading ||
              cat.subHeading ||
              'Explore CYGNUSA executive insights and guides.',
            image:
              featuredInsight?.imageUrl ||
              'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
            linkText: `Explore ${cat.name}`,
            linkHref: `/insights?category=${encodeURIComponent(cat.name)}`,
          },
    };
  });
}
