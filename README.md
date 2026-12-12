## Reflexão

**Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Separar cada coisa na sua pasta deixa o projeto organizado e fácil de mexer, principalmente quando ele começa a crescer.

Na pasta **pages** ficam as telas do site, como Projetos e Certificados. Cada página só monta o que vai aparecer, usando as peças prontas.

Na pasta **components** ficam as peças que eu uso em vários lugares, como o Card e o Button. No meu portfólio, o Card aparece em várias páginas. Se eu quiser mudar o estilo dele, altero em um arquivo só e o site inteiro muda.

Na pasta **services** fica a conversa com a API. Se o endereço da API mudar, eu mexo só no `api.js`, sem precisar mexer nas páginas.

Assim o código fica mais fácil de entender, de achar erros e de reaproveitar. Também ajuda no trabalho em grupo, porque cada pessoa pode mexer em uma parte sem bagunçar a do outro.