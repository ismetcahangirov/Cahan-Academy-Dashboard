import { EDELWEISS } from '../brand/brandPaths';
import { cn } from '../../lib/utils';

/**
 * Edelweiss — the brand's primary ornament motif.
 *
 * <Edelweiss />       the logo's own line-art flower (crisp from ~24px up): empty states, seals, hero art.
 * <EdelweissGlyph />  the same flower with bolder lines for small spots: divider centres, bullets, nav markers,
 *                     timeline dots (default h-4 w-4). Both use currentColor (default text-ornament).
 */
export const Edelweiss = ({ className = 'h-8 w-8', ...rest }) => (
  <svg
    viewBox={EDELWEISS.viewBox}
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    className={cn('text-ornament', className)}
    {...rest}
  >
    <path d={EDELWEISS.paths[0].d} />
  </svg>
);

/**
 * The logo's edelweiss redrawn with bolder lines for small spots (vector: public/ornaments/edelweiss-glyph.svg, the
 * same file as the site), painted through a mask in currentColor (.edel-glyph in styles/components.css).
 */
export const EdelweissGlyph = ({ className = 'h-4 w-4', ...rest }) => (
  <span aria-hidden="true" className={cn('edel-glyph text-ornament', className)} {...rest} />
);

export default Edelweiss;
