export default function Button({
  type = 'button',
  children,
  className = '',
  ...props
}) {
  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  );
}
