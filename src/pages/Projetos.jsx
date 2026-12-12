import Card from '../components/Card.jsx'
import Tag from '../components/Tag.jsx'
import ImagemTela from '../components/ImagemTela.jsx'
import { projetos } from '../data/dados.js'

function Projetos() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-4xl font-extrabold sm:text-5xl">Projetos</h1>
      <p className="mt-3 max-w-2xl text-lg text-tinta/75 dark:text-white/70">
        Dois projetos em que eu parti de um problema real e cheguei a uma
        solução digital.
      </p>

      <div className="mt-10 space-y-10">
        {/* map: repete o mesmo bloco para cada projeto do arquivo de dados */}
        {projetos.map((projeto) => (
          <Card key={projeto.id} className="p-6 sm:p-8">
            <p className="font-medium text-agua-escura dark:text-sol">{projeto.tipo}</p>
            <h2 className="mt-1 text-3xl font-extrabold">{projeto.titulo}</h2>

            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-bold">Problema</h3>
                <p className="mt-1 leading-relaxed">{projeto.problema}</p>

                <h3 className="mt-5 font-bold">Solução</h3>
                <p className="mt-1 leading-relaxed">{projeto.solucao}</p>

                <ul className="mt-5 list-disc space-y-1 pl-5">
                  {projeto.pontos.map((ponto) => (
                    <li key={ponto}>{ponto}</li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {projeto.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>

              {/* Só mostra os prints se o projeto tiver telas */}
              {projeto.telas.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {projeto.telas.map((tela) => (
                    <ImagemTela key={tela.nome} nome={tela.nome} arquivo={tela.arquivo} />
                  ))}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Projetos