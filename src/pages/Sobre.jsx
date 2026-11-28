import Card from '../components/Card'

export default function Sobre() {
  return (
    <section className="mx-auto max-w-3xl">
      <p className="font-bold tracking-widest text-yellow-600 dark:text-yellow-400">SOBRE O PROJETO</p>
      <h1 className="mt-2 text-3xl font-black">Arquitetura e tecnologias</h1>
      <Card className="mt-6">
        <p className="leading-7 text-slate-700 dark:text-slate-200">
          O PokéMundo é uma aplicação desenvolvida com React para demonstrar organização de pastas,
          navegação entre páginas, componentes reutilizáveis, consumo de API e gerenciamento global de tema.
        </p>
        <ul className="mt-5 list-inside list-disc space-y-2 text-slate-600 dark:text-slate-300">
          <li>React e React Router para interface e navegação.</li>
          <li>Tailwind CSS para estilização responsiva.</li>
          <li>Context API para compartilhar a preferência de tema.</li>
          <li>PokéAPI para obter dados externos.</li>
        </ul>
      </Card>
    </section>
  )
}