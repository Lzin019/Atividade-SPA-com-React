import Card from '../components/Card'
import './Home.css'

export default function Home() {
  const destaques = [
    {
      title: 'Desenvolvimento Web',
      description: 'Criamos sites modernos e responsivos com as melhores tecnologias',
      icon: 'Web'
    },
    {
      title: 'Aplicativos Mobile',
      description: 'Aplicativos nativos e híbridos para iOS e Android',
      icon: 'Mobile'
    },
    {
      title: 'Consultoria Tech',
      description: 'Orientamos sua empresa na transformação digital',
      icon: 'Consultoria'
    }
  ]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Bem-vindo à Devers.Ds</h1>
          <p>Soluções digitais transparentes e modernas para sua empresa</p>
          <button className="cta-button">Conheça Nossos Serviços</button>
        </div>
      </section>

      <section className="destaques">
        <div className="destaques-container">
          <h2>Por que escolher a Devers.Ds?</h2>
          <div className="cards-grid">
            {destaques.map((item, index) => (
              <Card
                key={index}
                title={item.title}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
