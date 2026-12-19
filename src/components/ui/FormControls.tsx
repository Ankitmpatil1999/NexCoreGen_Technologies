import React from 'react';

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  theme?: 'light' | 'dark';
}

const getLabelStyle = (theme: 'light' | 'dark'): React.CSSProperties => ({
  display: 'block',
  fontSize: theme === 'dark' ? '0.74rem' : '0.82rem',
  fontWeight: 700,
  color: theme === 'dark' ? '#CBD5E1' : '#334155',
  marginBottom: '0.35rem',
  letterSpacing: theme === 'dark' ? '0.04em' : '0.01em',
});

const getControlStyle = (theme: 'light' | 'dark', hasError: boolean): React.CSSProperties => ({
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: 'var(--radius-sm)',
  border: `1px solid ${
    hasError ? '#F87171' : theme === 'dark' ? 'rgba(255, 255, 255, 0.22)' : 'var(--border-strong)'
  }`,
  background: theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'var(--bg-white)',
  color: theme === 'dark' ? '#FFFFFF' : 'var(--text-dark)',
  fontSize: '0.9rem',
  fontFamily: 'inherit',
  outline: 'none',
});

export interface FormInputProps
  extends BaseFieldProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'id'> {}

export const FormInput: React.FC<FormInputProps> = ({
  id,
  label,
  error,
  theme = 'light',
  style,
  ...rest
}) => (
  <div>
    <label htmlFor={id} style={getLabelStyle(theme)}>
      {label}
    </label>
    <input
      id={id}
      aria-invalid={Boolean(error) || undefined}
      style={{ ...getControlStyle(theme, Boolean(error)), ...style }}
      {...rest}
    />
    {error && (
      <div role="alert" style={{ color: theme === 'dark' ? '#FCA5A5' : '#DC2626', fontSize: '0.74rem', marginTop: '0.28rem', fontWeight: 600 }}>
        {error}
      </div>
    )}
  </div>
);

export interface SelectDropdownProps
  extends BaseFieldProps,
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  options: ReadonlyArray<{ value: string; label: string }>;
  placeholder?: string;
}

export const SelectDropdown: React.FC<SelectDropdownProps> = ({
  id,
  label,
  error,
  theme = 'light',
  options,
  placeholder,
  style,
  ...rest
}) => (
  <div>
    <label htmlFor={id} style={getLabelStyle(theme)}>
      {label}
    </label>
    <select
      id={id}
      aria-invalid={Boolean(error) || undefined}
      style={{
        ...getControlStyle(theme, Boolean(error)),
        background: theme === 'dark' ? '#0B224B' : 'var(--bg-white)',
        ...style,
      }}
      {...rest}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {error && (
      <div role="alert" style={{ color: theme === 'dark' ? '#FCA5A5' : '#DC2626', fontSize: '0.74rem', marginTop: '0.28rem', fontWeight: 600 }}>
        {error}
      </div>
    )}
  </div>
);

export interface TextareaProps
  extends BaseFieldProps,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {}

export const Textarea: React.FC<TextareaProps> = ({
  id,
  label,
  error,
  theme = 'light',
  style,
  ...rest
}) => (
  <div>
    <label htmlFor={id} style={getLabelStyle(theme)}>
      {label}
    </label>
    <textarea
      id={id}
      aria-invalid={Boolean(error) || undefined}
      style={{ ...getControlStyle(theme, Boolean(error)), resize: 'vertical', ...style }}
      {...rest}
    />
    {error && (
      <div role="alert" style={{ color: theme === 'dark' ? '#FCA5A5' : '#DC2626', fontSize: '0.74rem', marginTop: '0.28rem', fontWeight: 600 }}>
        {error}
      </div>
    )}
  </div>
);
