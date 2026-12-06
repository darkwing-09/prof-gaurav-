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
            `[--stone-gradient:repeating-linear-gradient(100deg,#f5f1eb_0%,#f5f1eb_7%,transparent_11%,transparent_14%,#f5f1eb_18%)]
            [--editorial-aurora:repeating-linear-gradient(100deg,rgba(45,106,106,0.55)_8%,rgba(52,168,150,0.48)_14%,rgba(240,226,188,0.6)_20%,rgba(200,168,78,0.5)_26%,rgba(214,138,110,0.34)_31%,rgba(45,106,106,0.42)_37%)]
            [background-image:var(--stone-gradient),var(--editorial-aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            blur-[13px]
            after:content-[""] after:absolute after:inset-0
            after:[background-image:var(--stone-gradient),var(--editorial-aurora)]
            after:[background-size:200%,_100%]
            after:animate-aurora motion-reduce:after:animate-none
            after:mix-blend-multiply
            pointer-events-none
            absolute -inset-[12px] opacity-100 will-change-transform`,
            showRadialGradient &&
              '[mask-image:radial-gradient(ellipse_at_84%_6%,black_34%,transparent_88%)]'
          )}
        />
      </div>
      {children}
    </div>
  );
};
