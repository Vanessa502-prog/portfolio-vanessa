import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext.jsx'

const links = [
  { to: '/', texto: 'Início' },
  { to: '/projetos', texto: 'Projetos' },
  { to: '/certificados', texto: 'Certificados' },
  { to: '/contato', texto: 'Contato' },
]

function Header() {
  const { tema, alternarTema } = useTheme()

  return (
    <header className="sticky top-0 z-20 border-b border-agua/10 bg-nevoa/90 backdrop-blur dark:border-white/10 dark:bg-noite/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link to="/" className="font-titulo text-2xl font-extrabold text-agua-escura dark:text-white">
          Vanessa<span className="text-sol">.</span>
        </Link>

        <nav className="order-3 flex w-full justify-between gap-1 sm:order-2 sm:w-auto sm:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-medium transition sm:px-4 sm:text-base ${
                  isActive
                    ? 'bg-agua text-white dark:bg-sol dark:text-noite'
                    : 'hover:bg-agua/10 dark:hover:bg-white/10'
                }`
              }
            >
              {link.texto}
            </NavLink>
          ))}
        </nav>

        {/* Botão do tema claro/escuro (usa o ThemeContext) */}
        <button
          onClick={alternarTema}
          className="order-2 rounded-full border border-agua/30 px-4 py-2 text-sm font-semibold transition hover:bg-agua/10 dark:border-white/20 dark:hover:bg-white/10 sm:order-3"
          aria-label="Alternar entre tema claro e escuro"
        >
          {tema === 'claro' ? 'Tema escuro' : 'Tema claro'}
        </button>
      </div>
    </header>
  )
}

export default Header