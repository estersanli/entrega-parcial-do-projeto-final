import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'

export default function Home() {
  return (
    <section className="py-8 text-center">
      <p className="font-bold tracking-[0.25em] text-yellow-600 dark:text-yellow-400">EXPLORE O UNIVERSO POKÉMON</p>
      <h1 className="mt-4 text-4xl font-black sm:text-6xl">Bem-vindo ao PokéMundo</h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
        Um catálogo para descobrir Pokémon, conhecer seus tipos e explorar informações da PokéAPI.
      </p>
      <Link to="/catalogo"><Button className="mt-8">Explorar catálogo</Button></Link>
      <div className="mx-auto mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
        <Card><div className="text-3xl">📚</div><h2 className="mt-2 text-lg font-bold">Catálogo</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Consulte uma lista de Pokémon carregada diretamente da API.</p></Card>
        <Card><div className="text-3xl">🎨</div><h2 className="mt-2 text-lg font-bold">Tema personalizado</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Alterne entre tema claro e escuro em toda a aplicação.</p></Card>
      </div>
    </section>
  )
}