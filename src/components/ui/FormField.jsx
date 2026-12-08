import { cloneElement, isValidElement } from 'react';

// Підпис, підказка й помилка прив'язуються до поля через aria-describedby / aria-invalid.
export default function FormField({ id, label, hint, error, children }) {
  const describedBy =
    [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;

  const control = isValidElement(children)
    ? cloneElement(children, {
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
      })
    : children;

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {control}
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  );
}
