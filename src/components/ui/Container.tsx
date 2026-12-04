import type { HTMLAttributes, ReactNode } from 'react';
import './ui.css';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav';
}

export function Container({
  children,
  className = '',
  as: Tag = 'div',
  ...rest
}: ContainerProps) {
  return (
    <Tag className={`ui-container ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
