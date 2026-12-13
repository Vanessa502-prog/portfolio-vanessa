export const tecnologias = [
  'JavaScript',
  'React',
  'Tailwind CSS',
  'Python',
  'Figma',
  'Design Thinking',
]

export const areasDeInteresse = [
  'Cibersegurança',
  'Sistemas embarcados/IoT',
  'Engenharia de dados',
  'Machine Learning / MLOps',
]

export const projetos = [
  {
    id: 'clinica',
    tipo: 'Projeto integrador',
    titulo: 'Clínica-Escola: pré-cadastro e portal da recepção',
    problema:
      'Na Clínica-Escola Integrada Ana Lúcia Chaves Fecury, a recepção precisa sair do sistema o tempo todo para ver quantos pacientes estão esperando, as senhas e os contatos da equipe.',
    solucao:
      'Dois sites que ajudam o sistema da clínica (Totvs) sem substituí-lo. O paciente faz o pré-cadastro sozinho. A recepcionista confere os dados no portal e copia para o Totvs.',
    pontos: [
      'Pré-cadastro feito pelo próprio paciente, antes da consulta',
      'Portal da recepção só para consulta: atendimentos do dia, documentos e contatos',
      'Contatos da equipe prontos para copiar e colar',
      'Protótipo no Figma e site criado depois da validação com a clínica',
    ],
    tags: ['Figma', 'Design Thinking', 'UX'],
    telas: [
      { nome: 'Pré-cadastro', arquivo: '/images/clinica-precadastro.png' },
      { nome: 'Portal da recepção', arquivo: '/images/clinica-portal.png' },
    ],
  },
  {
    id: 'acqua',
    tipo: 'Sebrae Supernova',
    titulo: 'Acqua Inovare',
    problema:
      'Comunidades pesqueiras do estuário de São Luís percebem mudanças na água, mas essas percepções não viram dados que possam ser comprovados.',
    solucao:
      'Plataforma de monitoramento contínuo e georreferenciado da qualidade da água no estuário de São Luís. Ela transforma percepções de comunidades pesqueiras em dados válidos para prever áreas de pesca, comprovar contaminações e embasar políticas públicas.',
    pontos: [
      'Tema: Meio Ambiente e Sustentabilidade',
      'Monitoramento contínuo e com localização no mapa',
      'Dados das comunidades pesqueiras como base',
      'Apoio para políticas públicas',
    ],
    tags: ['Meio Ambiente', 'Sustentabilidade', 'Inovação'],
    telas: [],
  },
]

export const certificados = [
  {
    id: 'sebrae',
    titulo: 'Sebrae Supernova – 2ª Temporada',
    instituicao: 'Sebrae',
    periodo: 'Agosto a Novembro de 2026',
    horas: '70h',
    descricao:
      'Trilhas de empreendedorismo, modelagem de negócios e inovação no ambiente universitário.',
    imagem: '/certificados/sebrae-supernova.png',
  },
  {
    id: 'stackup',
    titulo: 'Bootcamp StackUp',
    instituicao: 'CEUMA · TechX',
    periodo: 'Setembro de 2026',
    horas: '20h',
    descricao:
      'Imersão prática em desenvolvimento Front-end e Back-end, com um projeto final.',
    imagem: '/certificados/bootcamp-stackup.png',
  },
  {
    id: 'maratona',
    titulo: 'Maratona de Programação',
    instituicao: 'CEUMA · TechX',
    periodo: '15 de outubro de 2026',
    horas: '4h',
    descricao: 'Prática de lógica de programação com Python.',
    imagem: '/certificados/maratona-programacao.png',
  },
]
