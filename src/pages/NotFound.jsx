import { Link } from 'react-router-dom'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="py-20 text-center">
      <p className="text-6xl">🧭</p>
      <h1 className="mt-4 text-3xl font-black">Página não encontrada</h1>
      <Link to="/"><Button className="mt-6">Voltar ao início</Button></Link>
    </section>
  )
}