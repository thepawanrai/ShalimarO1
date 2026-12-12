import { useEffect } from 'react';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  structuredData?: Record<string, unknown> | null;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  image = '/assets/township/oneworld-hero.jpg',
  type = 'website',
  breadcrumbs,
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const absoluteImage = image.startsWith('http') ? image : `${origin}${image}`;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', absoluteImage);
    setMetaTag('property', 'og:site_name', 'Shalimar OneWorld — Gomti Nagar Extension, Lucknow');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', absoluteImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Structured data graph
    const graph: Record<string, unknown>[] = [];
    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${origin}${b.path}`,
        })),
      });
    }
    if (structuredData) {
      graph.push(structuredData);
    }

    const scriptId = 'gn-seo-jsonld';
    let jsonLdEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (graph.length > 0) {
      if (!jsonLdEl) {
        jsonLdEl = document.createElement('script');
        jsonLdEl.id = scriptId;
        jsonLdEl.type = 'application/ld+json';
        document.head.appendChild(jsonLdEl);
      }
      jsonLdEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
    } else if (jsonLdEl) {
      jsonLdEl.remove();
    }
  }, [title, description, image, type, breadcrumbs, structuredData]);

  return null;
}
