import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../../lib/useInView';

interface RevealProps {
  children: ReactNode;
  variant?: 'fade-up' | 'ink-mask';
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();
  const baseClass = variant === 'ink-mask' ? 'ink-mask-reveal' : 'ink-reveal';
  const style = delayMs > 0 ? ({ '--reveal-delay': `${delayMs}ms` } as CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`${baseClass} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
