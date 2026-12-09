import { cn } from '../../lib/utils';

/**
 * OrnateFrame — the lace panel (satin framed by embroidered lace, see .card in styles/components.css); the lace has
 * its own corner motifs, so `corners` / `cornerSize` are still accepted but draw nothing.
 * Use for hero blocks, stat cards, featured content, result certificates. For dense list cards
 * prefer <Card> (plain thin frame) — flourishes on every row get noisy.
 *
 * <OrnateFrame className="p-6">...</OrnateFrame>
 * <OrnateFrame corners="diagonal" cornerSize="h-6 w-6" as="section">...</OrnateFrame>
 * Props: as, corners 'all'|'diagonal'|'none', cornerSize (classes), paper (parchment fill), className.
 */
const OrnateFrame = ({
  as: Tag = 'div',
  // eslint-disable-next-line no-unused-vars -- kept off the DOM: the lace has its own corners now
  corners,
  // eslint-disable-next-line no-unused-vars
  cornerSize,
  paper = false,
  className,
  children,
  ...rest
}) => {
  return (
    <Tag className={cn(paper ? 'card-paper' : 'card-ornate', 'relative', className)} {...rest}>
      {children}
    </Tag>
  );
};

export default OrnateFrame;
