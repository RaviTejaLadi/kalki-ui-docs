import React, { ButtonHTMLAttributes, useEffect, useState } from 'react';
import { cva, VariantProps } from 'class-variance-authority';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/utils';

const scrollButtonVariants = cva(
  [
    'fixed z-[60] flex items-center justify-center rounded-full border shadow-lg backdrop-blur-xl',
    'transition-[opacity,transform,background-color] duration-200 ease-out motion-reduce:transition-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
  ].join(' '),
  {
    variants: {
      size: {
        xs: 'h-8 w-8',
        sm: 'h-9 w-9',
        md: 'h-10 w-10',
        lg: 'h-11 w-11',
        xl: 'h-12 w-12',
      },
      position: {
        right: 'bottom-6 right-6',
        left: 'bottom-6 left-6',
        center: 'bottom-6 left-1/2 -translate-x-1/2',
      },
      variant: {
        primary: 'border-black/10 bg-primary text-primary-foreground hover:opacity-90',
        secondary: 'border-black/10 bg-secondary text-secondary-foreground hover:opacity-90',
        success: 'border-black/10 bg-success text-success-foreground hover:opacity-90',
        danger: 'border-black/10 bg-danger text-danger-foreground hover:opacity-90',
        warning: 'border-black/10 bg-warning text-warning-foreground hover:opacity-90',
        info: 'border-black/10 bg-info text-info-foreground hover:opacity-90',
        help: 'border-black/10 bg-help text-help-foreground hover:opacity-90',
        light: 'border-border/80 bg-card/85 text-foreground hover:bg-card',
        dark: 'border-white/15 bg-dark/90 text-dark-foreground hover:bg-dark',
        outline: 'border-border/85 bg-card/85 text-foreground hover:bg-card',
        ghost: 'border-transparent bg-muted/70 text-foreground hover:bg-muted',
      },
    },
    defaultVariants: {
      size: 'sm',
      position: 'right',
      variant: 'outline',
    },
  }
);

interface ScrollToTopProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof scrollButtonVariants> {
  threshold?: number;
  smooth?: boolean;
}

const ScrollToTop: React.FC<ScrollToTopProps> = ({
  threshold = 400,
  smooth = true,
  size = 'sm',
  position = 'right',
  variant = 'outline',
  className,
  style,
  onClick,
  ...rest
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > threshold);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, [threshold]);

  const scrollToTop = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: smooth && !prefersReduced ? 'smooth' : 'auto',
    });
  };

  const centerOffset = position === 'center' ? 'translateX(-50%) ' : '';

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={cn(scrollButtonVariants({ size, position, variant }), className)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: `${centerOffset}scale(${isVisible ? 1 : 0.85})`,
        pointerEvents: isVisible ? 'auto' : 'none',
        ...style,
      }}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      {...rest}
    >
      <ChevronUp className="size-4" strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
};

export default ScrollToTop;
export { scrollButtonVariants };
