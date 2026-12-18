'use client';

import { useMobileMenuContext } from '@/context/MobileMenuContext';
import { cn } from '@/utils/cn';

/** `onDark` for the gradient menu header (default), `onLight` for white backgrounds */
const MenuCloseButton = ({ variant = 'onDark' }: { variant?: 'onDark' | 'onLight' }) => {
  const { closeMenu } = useMobileMenuContext();
  const onDark = variant === 'onDark';

  return (
    <button
      type="button"
      onClick={closeMenu}
      aria-label="Close menu"
      className={cn(
        'relative flex size-10 cursor-pointer items-center justify-center rounded-full ring-1 transition-all duration-300 hover:rotate-90 active:scale-95',
        onDark
          ? 'bg-white/10 ring-white/20 hover:bg-white/20'
          : 'bg-brand-secondary-50 ring-brand-secondary-200 hover:bg-brand-secondary-100',
      )}>
      <span className={cn('absolute block h-0.5 w-4 rotate-45 rounded-full', onDark ? 'bg-white' : 'bg-brand-primary')} />
      <span className={cn('absolute block h-0.5 w-4 -rotate-45 rounded-full', onDark ? 'bg-white' : 'bg-brand-primary')} />
    </button>
  );
};

MenuCloseButton.displayName = 'MenuCloseButton';
export default MenuCloseButton;