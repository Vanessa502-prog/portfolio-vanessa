import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'

function Contato() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-4xl font-extrabold sm:text-5xl">Contato</h1>
      <p className="mt-3 text-lg text-tinta/75 dark:text-white/70">
        Quer conversar sobre um projeto ou uma oportunidade? Me manda um e-mail.
      </p>

      <Card className="mt-8 p-8">
        <p className="text-sm font-medium text-tinta/60 dark:text-white/60">E-mail</p>
        <p className="mt-1 break-all text-xl font-bold">vanessarodrigueslima471@gmail.com</p>
        <div className="mt-6">
          <Button href="mailto:vanessarodrigueslima471@gmail.com">Enviar e-mail</Button>
        </div>
      </Card>
    </div>
  )
}

export default Contato