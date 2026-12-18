'use client';

import { useMobileMenuContext } from '@/context/MobileMenuContext';
import { cn } from '@/utils/cn';
import type { CSSProperties, ReactNode } from 'react';
import type { NavIconKey } from '../navbar/data';
import NavIcon from '../navbar/NavIcon';

interface MobileMenuItemProps {
  id: string;
  title: string;
  children?: ReactNode;
  hasSubmenu?: boolean;
  icon?: NavIconKey;
  description?: string;
  /** The current page lives inside this group */
  highlight?: boolean;
  style?: CSSProperties;
}

const MobileMenuItem = ({
  id,
  title,
  children,
  hasSubmenu = false,
  icon,
  description,
  highlight = false,
  style,
}: MobileMenuItemProps) => {
  const { activeSubmenu, toggleSubmenu } = useMobileMenuContext();
  const isActive = activeSubmenu === id;

  return (
    <li
      style={style}
      className={cn(
        'overflow-hidden rounded-[22px] border transition-all duration-300',
        isActive
          ? 'border-brand-secondary-200 shadow-brand bg-white'
          : 'border-brand-secondary-100 bg-brand-secondary-50/50 hover:border-brand-secondary-200',
      )}>
      <button
        type="button"
        onClick={() => hasSubmenu && toggleSubmenu(id)}
        aria-expanded={hasSubmenu ? isActive : undefined}
        aria-controls={hasSubmenu ? `submenu-${id}` : undefined}
        className="flex w-full cursor-pointer items-center gap-3 p-3 text-left">
        {icon && (
          <span
            className={cn(
              'flex size-11 shrink-0 items-center justify-center rounded-2xl transition-all duration-300',
              isActive
                ? 'bg-brand-primary text-white'
                : 'text-brand-secondary-dark ring-brand-secondary-200 bg-white ring-1',
            )}>
            <NavIcon name={icon} />
          </span>
        )}

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="font-heading text-tagline-1 text-brand-primary block font-semibold">{title}</span>
            {highlight && <span className="bg-brand-cta size-1.5 rounded-full" aria-label="Current section" />}
          </span>
          {description && <span className="text-neutral-dark/55 text-tagline-3 block truncate">{description}</span>}
        </span>

        {hasSubmenu && (
          <span
            className={cn(
              'flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300',
              isActive ? 'bg-brand-primary rotate-180 text-white' : 'text-brand-secondary-dark bg-white',
            )}>
            <NavIcon name="chevron" className="size-4" />
          </span>
        )}
      </button>

      {hasSubmenu && children && (
        <div
          id={`submenu-${id}`}
          className={cn(
            'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
            isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
          )}>
          <div className="min-h-0 overflow-hidden" inert={!isActive}>
            <div className="border-brand-secondary-100 mx-3 mb-3 border-t pt-3">{children}</div>
          </div>
        </div>
      )}
    </li>
  );
};

MobileMenuItem.displayName = 'MobileMenuItem';
export default MobileMenuItem;
