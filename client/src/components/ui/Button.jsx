import { cn } from '../../lib/utils';
import Spinner from '../common/Spinner';

/**
 * Button — small-caps label on satin framed by embroidered lace (see .btn in styles/components.css; same as the site).
 *
 * variant:
 *   'primary'  wine satin (white satin on dark and wine surfaces), the main action of a view (one per area)
 *   'outline'  white satin (wine satin on dark and wine surfaces), the secondary action
 *   'ghost'    quiet text button, no lace (toolbar, cancel, icon buttons)
 *   'danger'   destructive: outline look, heavier label
 * Every lace button shows the logo's edelweiss right after its label (CSS ::after); motif={false} hides it.
 * size: 'sm' | 'md' | 'lg';  block: full width;  icon: lucide component (shown only on ghost and iconOnly buttons:
 * lace buttons carry just the label + edelweiss);  iconOnly: icon button (pass aria-label);
 * loading: shows a spinner and disables;  as: render another element/component (e.g. as={Link} to="/x").
 *
 * <Button onClick={save}>Yadda saxla</Button>
 * <Button variant="outline" as={Link} to="/courses">Bütün kurslar</Button>
 * <Button variant="danger" icon={Trash2} size="sm">Sil</Button>
 * <Button variant="ghost" iconOnly icon={X} aria-label={t('common.close')} />
 */
const Button = ({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  block = false,
  icon: Icon,
  iconOnly = false,
  motif,
  loading = false,
  disabled,
  className,
  children,
  type,
  ...rest
}) => {
  // lace buttons carry only their label and the edelweiss: icons show on icon-only and ghost buttons alone
  const LeadIcon = iconOnly || variant === 'ghost' ? Icon : undefined;
  const iconSize = size === 'sm' ? 15 : size === 'lg' ? 19 : 17;
  const isButton = Comp === 'button';

  return (
    <Comp
      type={isButton ? type || 'button' : type}
      disabled={isButton ? disabled || loading : undefined}
      aria-disabled={!isButton && (disabled || loading) ? true : undefined}
      aria-busy={loading || undefined}
      className={cn(
        'btn',
        `btn-${variant}`,
        size !== 'md' && `btn-${size}`,
        block && 'btn-block',
        iconOnly && 'btn-icon',
        motif === false && 'btn-nomotif',
        className
      )}
      {...rest}
    >
      {loading ? (
        <Spinner size="sm" color={variant === 'primary' ? 'onAccent' : 'accent'} />
      ) : (
        LeadIcon && <LeadIcon size={iconSize} strokeWidth={1.6} aria-hidden="true" />
      )}
      {!iconOnly && children}
    </Comp>
  );
};

export default Button;
