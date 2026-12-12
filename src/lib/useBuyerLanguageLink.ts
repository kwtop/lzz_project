import {useEffect} from 'react';

// Preserve only public search criteria or catalogue identifiers. Contact fields,
// messages, attachment names and file contents never enter this link.
export function useBuyerLanguageLink(query: string, ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const link = document.querySelector<HTMLAnchorElement>('a.lzz-language-switch');
    if (!link) return;
    const previous = link.getAttribute('href');
    if (!previous) return;
    const alternate = new URL(previous, window.location.href);
    if (alternate.origin !== window.location.origin) return;
    alternate.search = query;
    link.setAttribute('href', alternate.pathname + alternate.search + alternate.hash);
    return () => { link.setAttribute('href', previous); };
  }, [query, ready]);
}
