import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Projetos from './pages/Projetos.jsx'
import Certificados from './pages/Certificados.jsx'
import Contato from './pages/Contato.jsx'

// Aqui ficam todas as rotas. O Layout (Header + Footer) envolve todas as páginas.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/certificados" element={<Certificados />} />
        <Route path="/contato" element={<Contato />} />
      </Route>
    </Routes>
  )
}

export default App