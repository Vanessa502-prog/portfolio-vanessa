export async function buscarDados(url) {
  const resposta = await fetch(url)

  if (!resposta.ok) {
    throw new Error('Não deu para buscar os dados agora.')
  }

  return await resposta.json()
}