import React from 'react';
import { Link } from 'react-router-dom';
import { SidebarMenuSubItemProps } from '../types';
import { cn } from '@/utils';

export const SidebarMenuSubItem = React.forwardRef<HTMLAnchorElement, SidebarMenuSubItemProps>(
  ({ className, isOpen, onOpenChange: _onOpenChange, children, to, icon, ...props }, ref) => {
    void _onOpenChange;
    if (!isOpen) return null;

    return (
      <Link
        to={to}
        ref={ref}
        className={cn(
          'flex items-center rounded-lg py-1.5 pl-7 pr-2.5 text-[12.5px] font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground',
          className
        )}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {icon}
          <span className="truncate">{children}</span>
        </span>
      </Link>
    );
  }
);
SidebarMenuSubItem.displayName = 'SidebarMenuSubItem';
