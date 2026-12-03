const variants = {
  primary: 'bg-honey text-cocoa hover:bg-honey-light focus-visible:bg-honey-light',
  secondary:
    'border-[1.5px] border-taupe text-cocoa hover:bg-white focus-visible:bg-white',
  whatsapp: 'bg-green text-white hover:bg-green-dark focus-visible:bg-green-dark',
}

export default function Button({
  variant = 'primary',
  href,
  external = false,
  className = '',
  children,
  ...props
}) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <a
      href={href}
      className={`text-button inline-flex h-12 items-center justify-center rounded-full px-6 ${variants[variant]} ${className}`}
      {...externalProps}
      {...props}
    >
      {children}
    </a>
  )
}