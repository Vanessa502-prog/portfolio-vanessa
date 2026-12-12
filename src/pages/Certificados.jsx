import Card from '../components/Card.jsx'
import { certificados } from '../data/dados.js'

function Certificados() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-4xl font-extrabold sm:text-5xl">Certificados</h1>
      <p className="mt-3 max-w-2xl text-lg text-tinta/75 dark:text-white/70">
        Cursos e eventos que fiz em 2026 para praticar programação, inovação e
        empreendedorismo.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificados.map((item) => (
          <Card key={item.id} className="flex flex-col">
            <img
              src={item.imagem}
              alt={`Certificado: ${item.titulo}`}
              className="aspect-[1.41/1] w-full rounded-xl border border-agua/15 object-cover dark:border-white/10"
            />
            <h2 className="mt-4 text-xl font-bold">{item.titulo}</h2>
            <p className="text-sm font-medium text-agua-escura dark:text-sol">
              {item.instituicao} · {item.horas} · {item.periodo}
            </p>
            <p className="mt-2">{item.descricao}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Certificados