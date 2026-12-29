export interface SeoMetaInput {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  jsonLd?: Record<string, unknown> | null;
}

const BASE_URL = 'https://www.novuxops.com';
const DEFAULT_IMAGE = `${BASE_URL}/assets/novux-og-card.png`;
const DYNAMIC_JSONLD_ID = 'novux-dynamic-jsonld';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export function updatePageSeo({
  title,
  description,
  path,
  type = 'website',
  image = DEFAULT_IMAGE,
  jsonLd = null,
}: SeoMetaInput) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const fullUrl = normalizedPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${normalizedPath}`;
  const resolvedImage = image.startsWith('http') ? image : `${BASE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  document.title = title;
  upsertCanonical(fullUrl);
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', fullUrl);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', resolvedImage);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', resolvedImage);

  const existingScript = document.getElementById(DYNAMIC_JSONLD_ID);
  if (jsonLd) {
    const script = existingScript || document.createElement('script');
    script.id = DYNAMIC_JSONLD_ID;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(jsonLd);
    if (!existingScript) {
      document.head.appendChild(script);
    }
  } else if (existingScript) {
    existingScript.remove();
  }
}
