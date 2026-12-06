import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface AuroraBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        'relative flex flex-col min-h-[100svh] items-center justify-center bg-[#e8e4dd] text-[#1a1a2e] transition-colors',
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={cn(
            `[--stone-gradient:repeating-linear-gradient(100deg,#f5f1eb_0%,#f5f1eb_7%,transparent_10%,transparent_12%,#f5f1eb_16%)]
            [--editorial-aurora:repeating-linear-gradient(100deg,rgba(45,106,106,0.34)_10%,rgba(200,168,78,0.28)_16%,rgba(58,133,133,0.26)_22%,rgba(240,230,200,0.44)_28%,rgba(45,106,106,0.24)_34%)]
            [background-image:var(--stone-gradient),var(--editorial-aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            blur-[16px]
            after:content-[""] after:absolute after:inset-0
            after:[background-image:var(--stone-gradient),var(--editorial-aurora)]
            after:[background-size:200%,_100%]
            after:animate-aurora motion-reduce:after:animate-none
            after:mix-blend-multiply
            pointer-events-none
            absolute -inset-[12px] opacity-80 will-change-transform`,
            showRadialGradient &&
              '[mask-image:radial-gradient(ellipse_at_88%_12%,black_18%,transparent_76%)]'
          )}
        />
      </div>
      {children}
    </div>
  );
};
