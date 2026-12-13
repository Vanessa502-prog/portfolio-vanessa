import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Tag from '../components/Tag.jsx'
import { tecnologias, areasDeInteresse } from '../data/dados.js'

function Home() {
  return (
    <div>
      <section className="bg-linear-to-b from-agua/15 to-transparent dark:from-agua/25">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:pt-20">
          <p className="mb-3 font-medium text-agua-escura dark:text-sol">
            Estudante de Engenharia da Computação · CEUMA
          </p>
          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl">
            Vanessa Rodrigues Lima
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-tinta/80 dark:text-white/75">
            Gosto de transformar problemas reais em telas e sistemas fáceis de
            usar, do protótipo no Figma até o código em React.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/projetos">Ver projetos</Button>
            <Button to="/contato" variante="secundario">
              Falar comigo
            </Button>
          </div>

          <div className="mt-8">
            <p className="mb-2 text-sm font-semibold">Tecnologias</p>
            <div className="flex flex-wrap gap-2">
              {tecnologias.map((tec) => (
                <Tag key={tec}>{tec}</Tag>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold">Áreas de interesse</p>
            <div className="flex flex-wrap gap-2">
              {areasDeInteresse.map((area) => (
                <Tag key={area}>{area}</Tag>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-extrabold">O que você encontra aqui</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="text-xl font-bold">Projetos</h3>
            <p className="mt-2">
              O portal da recepção da Clínica-Escola e o Acqua Inovare, com o
              problema, a solução e as telas.
            </p>
            <div className="mt-4">
              <Button to="/projetos" variante="secundario">
                Abrir projetos
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-bold">Certificados</h3>
            <p className="mt-2">
              Sebrae Supernova, Bootcamp StackUp e Maratona de Programação, com
              o PDF de cada um.
            </p>
            <div className="mt-4">
              <Button to="/certificados" variante="secundario">
                Ver certificados
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default Home
