import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          Devers.Ds
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/servicos">Serviços</Link>
          <Link to="/equipe">Equipe</Link>
          <Link to="/contato">Contato</Link>
        </nav>
      </div>
    </header>
  )
}
