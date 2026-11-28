import Card from './Card'

export default function PokemonCard({ pokemon }) {
  const image = pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default

  return (
    <Card className="text-center transition hover:-translate-y-1 hover:shadow-lg">
      <p className="text-xs font-bold tracking-widest text-yellow-600 dark:text-yellow-400">#{String(pokemon.id).padStart(3, '0')}</p>
      {image && <img src={image} alt={pokemon.name} className="mx-auto h-36 w-36 object-contain" />}
      <h3 className="text-xl font-extrabold capitalize">{pokemon.name}</h3>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {pokemon.types.map(({ type }) => (
          <span key={type.name} className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold capitalize text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200">{type.name}</span>
        ))}
      </div>
    </Card>
  )
}