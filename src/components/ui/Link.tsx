import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import './ui.css';

interface BaseLinkProps {
  children: ReactNode;
  underline?: boolean;
  className?: string;
}

type InternalLinkProps = BaseLinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    to: string;
    href?: undefined;
  };

type ExternalLinkProps = BaseLinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

export type AppLinkProps = InternalLinkProps | ExternalLinkProps;

export function Link(props: AppLinkProps) {
  const { underline = true, className = '', children } = props;
  const classes = ['ui-link', underline ? 'ui-link--underline' : '', className]
    .filter(Boolean)
    .join(' ');

  if ('to' in props && props.to !== undefined) {
    const { to, underline: _u, className: _c, children: _ch, ...rest } = props;
    return (
      <RouterLink to={to} className={classes} {...rest}>
        {children}
      </RouterLink>
    );
  }

  const { href, underline: _u, className: _c, children: _ch, ...rest } = props as ExternalLinkProps;
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}
