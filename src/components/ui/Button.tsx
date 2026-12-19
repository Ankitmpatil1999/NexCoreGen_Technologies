import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  isLoading?: boolean;
  loadingLabel?: string;
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary: 'ui-btn ui-btn-primary',
  secondary: 'ui-btn ui-btn-secondary',
  text: 'ui-btn ui-btn-text',
  icon: 'ui-btn ui-btn-icon',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  isLoading = false,
  loadingLabel,
  disabled,
  className = '',
  children,
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={`${variantClassMap[variant]} ${className}`.trim()}
      {...rest}
    >
      {isLoading ? (
        <>
          <Loader2 size={16} className="motion-spinner" aria-hidden="true" />
          {loadingLabel || children}
        </>
      ) : (
        children
      )}
    </button>
  );
};

export const PrimaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="primary" {...props} />
);

export const SecondaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="secondary" {...props} />
);

export const IconButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="icon" {...props} />
);

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

export const TextLink: React.FC<TextLinkProps> = ({ className = '', children, ...rest }) => (
  <a className={`ui-btn ui-btn-text ${className}`.trim()} {...rest}>
    {children}
  </a>
);
