export default function Button({ href, onClick, children, variant = 'primary' }) {
  const cls = {
    primary: 'btn btn-primary',
    subtle: 'btn btn-subtle',
    ghost: 'btn btn-ghost',
  }[variant] || 'btn btn-primary'

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
