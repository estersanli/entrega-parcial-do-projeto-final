const BASE_URL = 'https://pokeapi.co/api/v2'

export async function buscarPokemons(limite = 12) {
  const resposta = await fetch(`${BASE_URL}/pokemon?limit=${limite}`)
  if (!resposta.ok) throw new Error('Não foi possível carregar os Pokémon.')
  const lista = await resposta.json()

  return Promise.all(lista.results.map(async (pokemon) => {
    const detalhe = await fetch(pokemon.url)
    if (!detalhe.ok) throw new Error('Falha ao carregar os detalhes de um Pokémon.')
    return detalhe.json()
  }))
}

export async function buscarPokemonPorNome(nome) {
  const resposta = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(nome.trim().toLowerCase())}`)
  if (!resposta.ok) throw new Error('Pokémon não encontrado.')
  return resposta.json()
}