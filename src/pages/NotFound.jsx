import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found-container">
        <h1 className="error-code">404</h1>
        <h2>Página Não Encontrada</h2>
        <p>Desculpe, a página que você está procurando não existe ou foi movida.</p>
        <Link to="/" className="btn-home">
          ← Voltar para Home
        </Link>
      </div>
    </div>
  )
}
