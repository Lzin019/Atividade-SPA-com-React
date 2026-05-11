import './Footer.css'

export default function Footer() {
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {anoAtual} Devers.Ds - Soluções em Tecnologia. Todos os direitos reservados.</p>
        <div className="footer-links">
          <a href="#privacy">Privacidade</a>
          <a href="#terms">Termos</a>
          <a href="#contact">Contato</a>
        </div>
      </div>
    </footer>
  )
}
