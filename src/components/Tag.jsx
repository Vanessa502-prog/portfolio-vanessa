function Tag({ children }) {
  return (
    <span className="rounded-full bg-agua/10 px-3 py-1 text-sm font-medium text-agua-escura dark:bg-sol/15 dark:text-sol">
      {children}
    </span>
  )
}

export default Tag