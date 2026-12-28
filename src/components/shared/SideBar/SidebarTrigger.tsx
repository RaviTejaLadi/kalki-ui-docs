import { PanelLeft } from 'lucide-react';
import React from 'react';
import { cn } from '@/utils';
import { useSidebar } from './context';

interface SidebarTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

export const SidebarTrigger = React.forwardRef<HTMLButtonElement, SidebarTriggerProps>(
  ({ className, ...props }: SidebarTriggerProps, ref) => {
    const { setExpanded, expanded } = useSidebar();

    return (
      <button
        ref={ref}
        type="button"
        className={cn('rounded-sm p-1 hover:bg-muted', className)}
        onClick={() => setExpanded(!expanded)}
        {...props}
      >
        <PanelLeft className="size-4 text-muted-foreground" />
      </button>
    );
  }
);
SidebarTrigger.displayName = 'SidebarTrigger';
