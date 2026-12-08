export default function AppButton({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  onClick,
  ...rest
}) {
  const className = `app-button app-button-${variant}`;
  return (
    <button
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}