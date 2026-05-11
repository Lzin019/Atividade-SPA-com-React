import Card from '../components/Card'
import './Home.css'

export default function Home() {
  const destaques = [
    {
      title: 'Desenvolvimento Web',
      description: 'Criamos sites modernos e responsivos com as melhores tecnologias',
      icon: '🌐'
    },
    {
      title: 'Aplicativos Mobile',
      description: 'Aplicativos nativos e híbridos para iOS e Android',
      icon: '📱'
    },
    {
      title: 'Consultoria Tech',
      description: 'Orientamos sua empresa na transformação digital',
      icon: '🎯'
    }
  ]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Bem-vindo à TechPro</h1>
          <p>Soluções em tecnologia para impulsionar seu negócio</p>
          <button className="cta-button">Conheça Nossos Serviços</button>
        </div>
      </section>

      <section className="destaques">
        <div className="destaques-container">
          <h2>Por que escolher a TechPro?</h2>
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
