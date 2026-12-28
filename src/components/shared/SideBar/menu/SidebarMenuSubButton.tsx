import { cn } from '@/utils';
import { ChevronRight } from 'lucide-react';
import React from 'react';
import { SidebarMenuSubButtonProps } from '../types';

export const SidebarMenuSubButton = React.forwardRef<HTMLButtonElement, SidebarMenuSubButtonProps>(
  ({ className, icon, children, isOpen, onOpenChange, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={Boolean(isOpen)}
        className={cn(
          'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold text-foreground/85 transition-colors hover:bg-muted/70',
          className
        )}
        onClick={() => onOpenChange?.(!isOpen)}
        {...props}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {icon}
          <span className="truncate">{children}</span>
        </span>
        <ChevronRight
          className={cn(
            'size-3.5 shrink-0 text-muted-foreground transition-transform duration-150',
            isOpen && 'rotate-90'
          )}
          aria-hidden="true"
        />
      </button>
    );
  }
);
SidebarMenuSubButton.displayName = 'SidebarMenuSubButton';
