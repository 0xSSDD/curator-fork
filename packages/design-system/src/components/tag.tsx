import clsx from 'clsx';

type Variant =
  | 'points'
  | 'bounty-dark'
  | 'active'
  | 'profile-points'
  | 'dark-icon'
  | 'mid-icon'
  | 'skill'
  | 'going'
  | 'payouts';

interface TagProps extends React.ComponentPropsWithoutRef<'div'> {
  variant?: Variant;
  icon?: React.ReactNode;
  text?: string;
  hasBackground?: boolean;
  textClassName?: string;
}

export const Tag = ({
  variant = 'points',
  hasBackground = true,
  icon,
  text,
  className,
  textClassName,
  ...rest
}: TagProps) => {
  const baseStyles = 'flex flex-row items-center gap-[6px] px-[6px] w-fit flex-shrink-0';

  const variants: Record<Variant, string> = hasBackground
    ? {
        points: 'bg-[var(--color-accent-purple-bg)] text-[var(--color-primary-accent-purple)] rounded-[6px]  px-[6px] ',
        'bounty-dark':
          'bg-[var(--color-primary-accent-purple)] text-[var(--color-secondary-white)] rounded-[6px]  px-[6px] ',
        active: 'bg-[var(--color-accent-success)] text-[var(--color-primary-text-dark)] rounded-[6px]  px-[6px] ',
        'profile-points':
          'bg-[var(--color-accent-blue-grey-bg)] text-[var(--color-primary-text-dark)] rounded-[1000px]   px-[6px] ',
        'dark-icon':
          'bg-[var(--color-primary-text-dark)] text-[var(--color-secondary-white)] rounded-[6px]   px-[6px] ',
        'mid-icon':
          'bg-[var(--color-accent-blue-grey-bg)] text-[var(--color-primary-text-dark)] rounded-[6px]   px-[6px] ',
        going: 'bg-accent-blue-grey-bg rounded-[34px] gap-[10px] px-[6px]',
        skill:
          'bg-[var(--color-secondary-white)] border border-[var(--color-secondary-medium-grey)] text-[var(--color-primary-text-dark)] rounded-[6px]  px-[6px] ',
        payouts:
          'bg-[var(--color-accent-purple-bg)] text-[var(--color-primary-accent-purple)] rounded-[6px]  px-[6px] ',
      }
    : {
        points: ' text-[var(--color-primary-accent-purple)]',
        'bounty-dark': '  text-[var(--color-secondary-white)]',
        active: '  text-[var(--color-primary-text-dark)]',
        'profile-points': '  text-[var(--color-primary-text-dark)]',
        'dark-icon': '  text-[var(--color-secondary-white)]',
        'mid-icon': '  text-[var(--color-primary-text-dark)]',
        going: ' rounded-[34px] gap-[10px]',
        skill: 'border border-[var(--color-secondary-medium-grey)] text-[var(--color-primary-text-dark)]',
        payouts: 'text-[var(--color-dark-text)]',
      };

  return (
    <div className={clsx(baseStyles, variants[variant], className)} {...rest}>
      {/* For all except 'skill', show icon before text */}
      {variant !== 'skill' && icon && <span className="w-3 h-3 flex-none">{icon}</span>}

      <span className={textClassName}>{text}</span>

      {/* For 'skill', show icon after text */}
      {variant === 'skill' && icon && <span className="w-3 h-3 flex-none">{icon}</span>}
    </div>
  );
};
