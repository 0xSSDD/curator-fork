import clsx from 'clsx';
import type { ComponentPropsWithoutRef, ElementType } from 'react';

type ButtonProps<C extends ElementType = 'button'> = {
  as?: C;
  variant?: 'primary' | 'secondary';
  className?: string;
} & Omit<ComponentPropsWithoutRef<C>, 'as' | 'className'>;

export const Button = <C extends ElementType = 'button'>({
  as,
  variant = 'primary',
  className,
  ...props
}: ButtonProps<C>) => {
  const base =
    'cursor-pointer button-text p-2 md:p-1.5 min-h-6 rounded-md text-m disabled:cursor-not-allowed disabled:bg-accent-blue-grey-bg disabled:text-grey-light-text focus-visible:ring-2 focus:outline-none';
  const variants = {
    primary: 'bg-cta text-white hover:bg-cta-hover active:bg-cta-active focus-visible:ring-cta-outline',
    secondary:
      'bg-white text-dark-text border border-grey-light hover:border-dark-text active:border-dark-text focus-visible:ring-cta-outline disabled:hover:border-disabled disabled:active:border-disabled box-border',
  } as const;

  const mergedClassName = clsx(base, variants[variant], className);

  if (as) {
    const Component = as as ElementType;
    const { className: _ignoredClassName, ...restProps } = props as ComponentPropsWithoutRef<ElementType> & {
      className?: string;
    };

    return <Component {...restProps} className={mergedClassName} />;
  }

  const {
    className: _buttonClassName,
    type,
    ...restButtonProps
  } = props as ComponentPropsWithoutRef<'button'> & {
    type?: ComponentPropsWithoutRef<'button'>['type'];
    className?: string;
  };

  return <button type={type ?? 'button'} {...restButtonProps} className={mergedClassName} />;
};
