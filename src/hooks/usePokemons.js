import { useCallback, useEffect, useState } from 'react'
import { buscarPokemons } from '../services/api'

export function usePokemons(limite = 12) {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  const recarregar = useCallback(async () => {
    setLoading(true)
    setErro('')
    try {
      const dados = await buscarPokemons(limite)
      setPokemons(dados)
    } catch (error) {
      setErro(error.message || 'Erro ao consultar a API.')
    } finally {
      setLoading(false)
    }
  }, [limite])

  useEffect(() => {
    recarregar()
  }, [recarregar])

  return { pokemons, loading, erro, recarregar }
}