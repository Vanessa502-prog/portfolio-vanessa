import { Link } from 'react-router-dom'

// Button reutilizável, estilizado com Tailwind.
// variante="principal" (preenchido) ou "secundario" (só borda)
function Button({ children, variante = 'principal', to, href, onClick }) {
  const base =
    'inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-sol/60'

  const estilos = {
    principal: 'bg-agua text-white hover:bg-agua-escura',
    secundario:
      'border-2 border-agua text-agua hover:bg-agua hover:text-white dark:border-sol dark:text-sol dark:hover:bg-sol dark:hover:text-noite',
  }

  const classes = `${base} ${estilos[variante]}`

  // Se tem "to", é um link para outra página do app (React Router)
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  // Se tem "href", é um link normal (site externo, PDF ou e-mail)
  if (href) {
    const abreEmOutraAba = !href.startsWith('mailto:')
    return (
      <a
        href={href}
        target={abreEmOutraAba ? '_blank' : undefined}
        rel="noreferrer"
        className={classes}
      >
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export default Button