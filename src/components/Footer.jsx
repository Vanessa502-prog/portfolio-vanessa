const ano = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-agua/10 py-8 text-center text-sm text-tinta/70 dark:border-white/10 dark:text-white/60">
      <p>
        © {ano} Vanessa Rodrigues Lima. Feito com React, Tailwind e React Router.
      </p>
    </footer>
  )
}

export default Footer