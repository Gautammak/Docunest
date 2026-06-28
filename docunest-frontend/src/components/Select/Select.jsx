export default function Select({
  label,
  name,
  value,
  onChange,
  disabled = false,
  error,
  options = [],
  placeholder,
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

  const resolvedInputClass = className || `w-full px-4 py-2.5 bg-white/5 border rounded-lg text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition ${
    error ? 'border-red-500/50' : 'border-white/10'
  }`;

  return (
    <div className={defaultWrapperClass}>
      {label && <label className={defaultLabelClass}>{label}</label>}
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={resolvedInputClass}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const lbl = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={val} value={val}>
              {lbl}
            </option>
          );
        })}
      </select>
      {error && (
        <p className={defaultErrorClass}>
          {isDefaultStyles ? '' : <span>•</span>} {error}
        </p>
      )}
    </div>
  );
}
