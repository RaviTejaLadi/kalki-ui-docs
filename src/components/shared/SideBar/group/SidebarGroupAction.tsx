import { cn } from '@/utils';
import React from 'react';

interface SidebarGroupActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children?: React.ReactNode;
}

export const SidebarGroupAction = React.forwardRef<HTMLButtonElement, SidebarGroupActionProps>(
  ({ className, children, ...props }: SidebarGroupActionProps, ref) => (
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
SidebarGroupAction.displayName = 'SidebarGroupAction';
