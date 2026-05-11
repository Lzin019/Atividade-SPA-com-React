import './Sobre.css'

export default function Sobre() {
  return (
    <div className="sobre">
      <div className="sobre-container">
        <h1>Sobre a TechPro</h1>
        
        <section className="descricao">
          <p>
            A TechPro é uma empresa especializada em soluções tecnológicas inovadoras. 
            Com mais de 10 anos de experiência, desenvolvemos projetos que transformam 
            ideias em realidade digital, sempre com qualidade e dedicação.
          </p>
        </section>

        <section className="mvv">
          <div className="mvv-item">
            <h2>🎯 Missão</h2>
            <p>
              Fornecer soluções tecnológicas de alta qualidade que agreguem valor 
              aos negócios de nossos clientes, impulsionando seu crescimento digital.
            </p>
          </div>

          <div className="mvv-item">
            <h2>👁️ Visão</h2>
            <p>
              Ser a empresa de tecnologia mais confiável e inovadora, reconhecida 
              por excelência em serviços e satisfação dos clientes.
            </p>
          </div>

          <div className="mvv-item">
            <h2>⭐ Valores</h2>
            <ul>
              <li>Excelência em tudo que fazemos</li>
              <li>Integridade e transparência</li>
              <li>Inovação contínua</li>
              <li>Compromisso com o cliente</li>
              <li>Responsabilidade social</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
