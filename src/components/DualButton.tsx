import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface DualButtonProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'dark' | 'light' | 'glass' | 'outline-dark';
  fullWidth?: boolean;
  iconArrow?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}

export function DualButton({
  label,
  to,
  href,
  onClick,
  variant = 'dark',
  fullWidth = false,
  iconArrow = false,
  type = 'button',
  disabled = false,
  className = '',
}: DualButtonProps) {
  const classes = [
    'u-btn',
    `u-btn--${variant}`,
    fullWidth ? 'u-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content: ReactNode = (
    <span className="u-btn__viewport">
      <span className="u-btn__front">
        {label}
        {iconArrow && <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />}
      </span>
      <span className="u-btn__back" aria-hidden="true">
        {label}
        {iconArrow && <ArrowUpRight size={15} strokeWidth={1.75} />}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
