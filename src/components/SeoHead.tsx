import { useLayoutEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function SeoHead({ title, description, path, noindex = false, schema }: SeoHeadProps) {
  useLayoutEffect(() => {
    document.title = title;

    const origin = window.location.origin;
    const canonicalUrl = path === '/' ? `${origin}/` : `${origin}${path}`;
    const imageUrl = `${origin}/logo.svg`;
    const robotsValue = noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('name', 'robots', robotsValue);
    setMeta('name', 'googlebot', noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', 'AstroBirthChart');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (noindex) {
      if (canonicalLink) canonicalLink.remove();
    } else {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    const existingJsonLd = document.getElementById('astro-json-ld');
    if (existingJsonLd) {
      existingJsonLd.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'astro-json-ld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, path, noindex, schema]);

  return null;
}
