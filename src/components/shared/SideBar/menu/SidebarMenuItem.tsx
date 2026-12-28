import React from 'react';
import { Link } from 'react-router-dom';
import { SidebarMenuItemProps } from '../types';
import { cn } from '@/utils';
import { useSidebar } from '../context';

export const SidebarMenuItem = React.forwardRef<HTMLAnchorElement, SidebarMenuItemProps>(
  ({ className, icon, active, children, to, ...props }, ref) => {
    const { expanded } = useSidebar();
    const isExternal = /^https?:\/\//i.test(to);
    const classes = cn(
      'mb-1 flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-muted-foreground transition-colors',
      'hover:bg-muted/70 hover:text-foreground',
      active && 'bg-[var(--docs-wash)] text-[var(--docs-accent)]',
      !expanded && 'justify-center',
      className
    );

    if (isExternal) {
      return (
        <a
          href={to}
          ref={ref}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {icon}
          {expanded ? <span className="truncate">{children}</span> : null}
        </a>
      );
    }

    return (
      <Link to={to} ref={ref} className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {icon}
        {expanded ? <span className="truncate">{children}</span> : null}
      </Link>
    );
  }
);
SidebarMenuItem.displayName = 'SidebarMenuItem';
