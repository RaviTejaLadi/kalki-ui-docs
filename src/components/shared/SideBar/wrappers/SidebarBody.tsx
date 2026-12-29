import { cn } from '@/utils';
import React from 'react';
import { SidebarContentProps } from '../types';

export const SidebarBody = React.forwardRef<HTMLDivElement, SidebarContentProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('min-h-0 flex-1 overflow-y-auto overscroll-contain pb-10', className)} {...props}>
      {children}
    </div>
  )
);
SidebarBody.displayName = 'SidebarBody';
