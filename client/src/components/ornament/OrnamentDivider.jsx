import { cn } from '../../lib/utils';
import { EdelweissGlyph } from './Edelweiss';

/**
 * OrnamentDivider — the edelweiss in the middle, a vintage scroll on each side of it and a fine stroke tapering
 * away from the centre (the same as the site). The scroll is vector art (public/ornaments/divider-scroll.svg)
 * drawn through a mask in currentColor (.orn-scroll in styles/components.css).
 * Goes under every ScriptTitle, above tables, between form sections, inside modals.
 *
 * <OrnamentDivider />                       centred (default)
 * <OrnamentDivider align="start" />         glyph at the start, one scroll + stroke running to the right
 * <OrnamentDivider motif="dot" />
 * Props: align 'center'|'start', motif 'edelweiss'|'dot'|'none', className.
 * `line` and `draw` are kept for older call sites and no longer change anything (one style for every divider).
 */
const Motif = ({ motif }) => {
  if (motif === 'none') return null;
  if (motif === 'dot') return <span className="mx-1 inline-block h-1.5 w-1.5 rotate-45 bg-current" aria-hidden="true" />;
  return <EdelweissGlyph className="mx-1 h-4 w-4 shrink-0 text-current" />;
};

/** The scroll beside the flower; the art is the left one, `flip` mirrors it for the right side. */
const Scroll = ({ flip }) => <span aria-hidden="true" className={cn('orn-scroll', flip && '-scale-x-100')} />;

/** Fine stroke: thickest next to the scroll, thinning to a point at the outer end. */
const Taper = ({ flip, className }) => (
  <svg
    viewBox="0 0 120 4"
    aria-hidden="true"
    focusable="false"
    preserveAspectRatio="none"
    className={cn('h-[3px] shrink-0', className)}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
  >
    <path d="M0 2L118 1Q120 2 118 3Z" fill="currentColor" />
  </svg>
);

// eslint-disable-next-line no-unused-vars -- line / draw stay accepted so older call sites keep working
const OrnamentDivider = ({ align = 'center', motif = 'edelweiss', line, draw, className }) => {
  const centerW = 'w-24 sm:w-32';
  const startW = 'w-36 sm:w-48';
  return (
    <div
      role="presentation"
      className={cn(
        'flex items-center gap-[3px] text-ornament',
        align === 'center' ? 'justify-center' : 'justify-start',
        className
      )}
    >
      {align === 'center' && (
        <>
          <Taper className={centerW} />
          <Scroll />
        </>
      )}
      <Motif motif={motif} />
      <Scroll flip />
      <Taper flip className={align === 'center' ? centerW : startW} />
    </div>
  );
};

export default OrnamentDivider;
