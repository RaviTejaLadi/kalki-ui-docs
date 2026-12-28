import React from 'react';
import { SidebarGroupProps } from '../types';
import { cn } from '@/utils';
import { useSidebar } from '../context';

export const SidebarGroupLabel = React.forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ className, children, ...props }, ref) => {
    const { expanded } = useSidebar();

    if (!expanded) return null;

    return (
      <div
        ref={ref}
        className={cn(
          'px-2.5 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground/85',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
SidebarGroupLabel.displayName = 'SidebarGroupLabel';
