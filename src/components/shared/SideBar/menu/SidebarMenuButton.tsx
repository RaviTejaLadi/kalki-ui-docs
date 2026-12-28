import { cn } from '@/utils';
import React from 'react';

interface SidebarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children?: React.ReactNode;
}

export const SidebarMenuButton = React.forwardRef<HTMLButtonElement, SidebarMenuButtonProps>(
  ({ className, children, ...props }: SidebarMenuButtonProps, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(
        'flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-muted/70',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);
SidebarMenuButton.displayName = 'SidebarMenuButton';
