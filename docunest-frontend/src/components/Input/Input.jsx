export default function Input({
  label,
  type = 'text',
  name,
  value,
  onChange,
  disabled = false,
  error,
  placeholder,
  icon: Icon,
  suffixIcon: SuffixIcon,
  onSuffixClick,
  className = '',
  labelClassName = '',
  wrapperClassName = '',
  errorClassName = '',
  inputWrapperClassName = '',
  iconClassName = '',
  suffixClassName = '',
  ...props
}) {
  const isDefaultStyles = !className;

  const defaultWrapperClass = isDefaultStyles ? 'space-y-1.5' : wrapperClassName;
  const defaultLabelClass = isDefaultStyles ? 'block text-sm font-medium text-slate-300' : labelClassName;
  const defaultInputWrapperClass = isDefaultStyles ? 'relative' : inputWrapperClassName;
  const defaultErrorClass = isDefaultStyles ? 'mt-1 text-xs text-red-400' : errorClassName;
  const defaultIconClass = isDefaultStyles ? 'absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500' : iconClassName;
  const defaultSuffixClass = isDefaultStyles ? 'absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition disabled:cursor-not-allowed disabled:opacity-60' : suffixClassName;

  const resolvedInputClass = className || `w-full ${Icon ? 'pl-10' : 'px-4'} ${
    SuffixIcon || onSuffixClick ? 'pr-10' : 'pr-4'
  } py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition disabled:cursor-not-allowed disabled:opacity-60 ${
    error ? 'border-red-500/50' : 'border-white/10'
  }`;

  return (
    <div className={defaultWrapperClass}>
      {label && <label className={defaultLabelClass}>{label}</label>}
      <div className={defaultInputWrapperClass}>
        {Icon && <Icon className={defaultIconClass} />}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className={resolvedInputClass}
          {...props}
        />
        {(SuffixIcon || onSuffixClick) && (
          <button
            type="button"
            onClick={onSuffixClick}
            disabled={disabled}
            className={defaultSuffixClass}
          >
            {SuffixIcon && <SuffixIcon className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && (
        <p className={defaultErrorClass}>
          {isDefaultStyles ? '' : <span>•</span>} {error}
        </p>
      )}
    </div>
  );
}
