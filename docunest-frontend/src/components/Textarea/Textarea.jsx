export default function Textarea({
  label,
  name,
  value,
  onChange,
  disabled = false,
  error,
  placeholder,
  rows = 5,
  className = '',
  labelClassName = '',
  wrapperClassName = '',
  errorClassName = '',
  ...props
}) {
  const isDefaultStyles = !className;

  const defaultWrapperClass = isDefaultStyles ? 'space-y-1.5' : wrapperClassName;
  const defaultLabelClass = isDefaultStyles ? 'block text-sm font-medium text-slate-300' : labelClassName;
  const defaultErrorClass = isDefaultStyles ? 'mt-1 text-xs text-red-400' : errorClassName;

  const resolvedInputClass = className || `w-full px-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition resize-none ${
    error ? 'border-red-500/50' : 'border-white/10'
  }`;

  return (
    <div className={defaultWrapperClass}>
      {label && <label className={defaultLabelClass}>{label}</label>}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        rows={rows}
        className={resolvedInputClass}
        {...props}
      />
      {error && (
        <p className={defaultErrorClass}>
          {isDefaultStyles ? '' : <span>•</span>} {error}
        </p>
      )}
    </div>
  );
}
