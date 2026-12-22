import { useEffect } from 'react';

export const SITE_URL = 'https://shifitlabs.tech';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!content) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageMeta({
  title,
  description,
  canonicalPath,
  robots = 'index, follow',
  ogImage = DEFAULT_OG_IMAGE,
  skip = false,
} = {}) {
  useEffect(() => {
    if (skip) return;

    const isNoIndex = typeof robots === 'string' && robots.includes('noindex');
    const canonicalUrl =
      !isNoIndex && canonicalPath ? `${SITE_URL}${canonicalPath}` : null;

    if (title) {
      document.title = title;
      upsertMeta('property', 'og:title', title);
      upsertMeta('name', 'twitter:title', title);
    }

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    upsertMeta('name', 'robots', robots);
    upsertCanonical(canonicalUrl);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', isNoIndex ? null : ogImage);
    upsertMeta('name', 'twitter:image', isNoIndex ? null : ogImage);
  }, [title, description, canonicalPath, robots, ogImage, skip]);
}
