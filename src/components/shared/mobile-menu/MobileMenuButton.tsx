'use client';

import { useMobileMenuContext } from '@/context/MobileMenuContext';
import { cn } from '@/utils/cn';

const MobileMenuButton = () => {
  const { isOpen, openMenu } = useMobileMenuContext();

  return (
    <button
      type="button"
      onClick={openMenu}
      aria-label="Open menu"
      aria-expanded={isOpen}
      className={cn(
        'group/burger shadow-brand fixed top-4 right-4 z-50 flex size-12 cursor-pointer items-center justify-center rounded-full bg-[image:var(--color-gradient-brand)] ring-1 ring-white/15 transition-all duration-300 hover:ring-white/30 active:scale-95 xl:hidden',
        isOpen && 'pointer-events-none opacity-0',
      )}>
      <span className="flex w-5 flex-col items-end gap-[5px]">
        <span className="block h-0.5 w-5 rounded-full bg-white transition-all duration-300" />
        <span className="bg-brand-secondary-light block h-0.5 w-3 rounded-full transition-all duration-300 group-hover/burger:w-5" />
        <span className="block h-0.5 w-4 rounded-full bg-white transition-all duration-300 group-hover/burger:w-5" />
      </span>
    </button>
  );
};

MobileMenuButton.displayName = 'MobileMenuButton';
export default MobileMenuButton;
