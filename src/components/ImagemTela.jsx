import { useState } from 'react'

// Mostra o print do projeto. Se a imagem ainda não estiver na pasta public/images,
// aparece uma caixinha avisando qual arquivo colocar.
function ImagemTela({ nome, arquivo }) {
  const [deuErro, setDeuErro] = useState(false)

  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-agua/20 bg-nevoa dark:border-white/10 dark:bg-noite">
        <div className="flex gap-1.5 border-b border-agua/10 px-3 py-2 dark:border-white/10">
          <span className="h-2.5 w-2.5 rounded-full bg-sol" />
          <span className="h-2.5 w-2.5 rounded-full bg-agua/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-agua/20" />
        </div>

        {deuErro ? (
          <div className="flex aspect-video items-center justify-center p-4 text-center text-sm text-tinta/60 dark:text-white/50">
            Coloque o print em <br />
            public{arquivo}
          </div>
        ) : (
          <img
            src={arquivo}
            alt={`Tela: ${nome}`}
            className="aspect-video w-full object-cover object-top"
            onError={() => setDeuErro(true)}
          />
        )}
      </div>
      <figcaption className="mt-2 text-center text-sm font-medium">{nome}</figcaption>
    </figure>
  )
}

export default ImagemTela