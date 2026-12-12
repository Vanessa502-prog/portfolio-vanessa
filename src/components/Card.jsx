function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl border border-agua/15 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-noite-card ${className}`}
    >
      {children}
    </div>
  )
}

export default Card