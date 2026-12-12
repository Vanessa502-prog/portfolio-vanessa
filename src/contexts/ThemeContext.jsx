import { createContext, useContext, useEffect, useState } from 'react'

// 1) Criamos o contexto (uma "caixinha" que qualquer componente pode abrir)
const ThemeContext = createContext()

// 2) O Provider guarda o tema e entrega para o app inteiro
export function ThemeProvider({ children }) {
  // Começa lendo o que foi salvo no localStorage. Se não tem nada, usa "claro".
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('tema') || 'claro'
  })

  // Sempre que o tema mudar: troca a classe "dark" no <html> e salva no localStorage
  useEffect(() => {
    if (tema === 'escuro') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema(tema === 'claro' ? 'escuro' : 'claro')
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  )
}

// 3) Um hook pequeno para facilitar o uso: const { tema, alternarTema } = useTheme()
export function useTheme() {
  return useContext(ThemeContext)
}