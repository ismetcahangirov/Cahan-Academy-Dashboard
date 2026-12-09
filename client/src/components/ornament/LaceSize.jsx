import { useEffect } from 'react';

/**
 * LaceSize — marks the big lace blocks (.card, .card-paper, .card-ornate, .letter-paper at least MIN px on both sides)
 * with data-lace-size="lg"; styles/components.css gives them larger rounded corners (a bigger --lace). Small cards
 * keep theirs. Same as the site. Mounted once in App; watches size changes and cards added later. Renders nothing.
 */
const SELECTOR = '.card, .card-paper, .card-ornate, .letter-paper';
const MIN = 420; // px on both sides
const OFF = 380; // a marked block stays marked down to this (no flip-flop when its own bigger frame reflows it)

function size(el) {
  const m = Math.min(el.offsetWidth, el.offsetHeight);
  if (!m) return;
  const lg = el.dataset.laceSize === 'lg' ? m >= OFF : m >= MIN;
  if (lg && el.dataset.laceSize !== 'lg') el.dataset.laceSize = 'lg';
  else if (!lg && el.dataset.laceSize) delete el.dataset.laceSize;
}

const LaceSize = () => {
  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) size(e.target);
    });
    const watch = (root) => root.querySelectorAll(SELECTOR).forEach((el) => ro.observe(el));
    watch(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches(SELECTOR)) ro.observe(n);
          watch(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
};

export default LaceSize;
