const BASE =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-accent to-accent2 text-white shadow-soft hover:brightness-110 active:scale-[0.98] dark:text-slate-950',
  secondary: 'border border-line bg-surface/70 text-ink hover:border-accent hover:text-accent active:scale-[0.98]',
  ghost: 'text-ink hover:text-accent',
}

// Renders an <a> when `href` is given, otherwise a <button>.
export default function Button({ variant = 'primary', href, className = '', children, ...rest }) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
