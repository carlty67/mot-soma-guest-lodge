/**
 * Accessible form field: label, input / textarea / select, hint and error text,
 * all wired together with aria attributes.
 *
 *   <TextField id="x" name="name" label="Full name" required value={…} onChange={…} error={…} />
 *   <TextField as="select" …><option>…</option></TextField>
 *   <TextField as="textarea" rows={4} … />
 */
export default function TextField({
  id,
  name,
  label,
  as: Tag = 'input',
  type = 'text',
  value,
  onChange,
  error,
  hint,
  required = false,
  className = '',
  children,
  ...rest
}) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-charcoal">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-gold-deep">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-charcoal/55"> (optional)</span>
        )}
      </label>
      <Tag
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...(Tag === 'input' ? { type } : {})}
        className={`block w-full rounded-sm border bg-white px-4 py-3 text-base text-charcoal transition-colors placeholder:text-charcoal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 ${
          error ? 'border-red-700' : 'border-charcoal/20'
        }`}
        {...rest}
      >
        {children}
      </Tag>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-charcoal/60">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
