import { useEffect, useState } from 'react'
import { buscarPokemons } from '../services/api'
import PokemonCard from '../components/PokemonCard'
import Button from '../components/Button'

export default function Catalogo() {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true

    async function carregar() {
      try {
        const dados = await buscarPokemons(12)
        if (ativo) setPokemons(dados)
      } catch (error) {
        if (ativo) setErro(error.message || 'Erro ao consultar a API.')
      } finally {
        if (ativo) setLoading(false)
      }
    }

    carregar()
    return () => { ativo = false }
  }, [])

  async function tentarNovamente() {
    setLoading(true)
    setErro('')
    try {
      setPokemons(await buscarPokemons(12))
    } catch (error) {
      setErro(error.message || 'Erro ao consultar a API.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <div className="mb-8">
        <p className="font-bold tracking-widest text-yellow-600 dark:text-yellow-400">POKÉDEX</p>
        <h1 className="mt-2 text-3xl font-black">Catálogo de Pokémon</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Os dados desta página são carregados pela PokéAPI.</p>
      </div>
      {loading && <p className="py-12 text-center text-slate-500">Carregando Pokémon...</p>}
      {!loading && erro && <div className="rounded-xl bg-red-100 p-5 text-red-800 dark:bg-red-950 dark:text-red-200"><p>{erro}</p><Button onClick={tentarNovamente} className="mt-3">Tentar novamente</Button></div>}
      {!loading && !erro && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pokemons.map((pokemon) => <PokemonCard key={pokemon.id} pokemon={pokemon} />)}
        </div>
      )}
    </section>
  )
}