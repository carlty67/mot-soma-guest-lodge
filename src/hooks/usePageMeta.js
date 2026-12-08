import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '../data/site.js';

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const [, name, val] = selector.match(/\[(\w+)="([^"]+)"\]/) ?? [];
    if (name) el.setAttribute(name, val);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/**
 * Sets the browser-tab title, meta description, Open Graph tags and canonical
 * URL for the current page. Titles: "Page | Site name" (the homepage title is
 * used as-is). Lightweight replacement for react-helmet.
 */
export default function usePageMeta({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `${site.url}${pathname}`);
    setMeta('link[rel="canonical"]', 'href', `${site.url}${pathname === '/' ? '/' : pathname}`);
  }, [title, description, pathname]);
}
