import Card from '../components/Card'
import './Servicos.css'

export default function Servicos() {
  const servicos = [
    {
      title: 'Desenvolvimento Web',
      description: 'Websites responsivos e aplicações web modernas com React, Vue ou Angular',
      icon: '💻'
    },
    {
      title: 'Desenvolvimento Mobile',
      description: 'Apps nativos e multiplataforma para iOS, Android e web',
      icon: '📱'
    },
    {
      title: 'E-commerce',
      description: 'Plataformas de vendas online com integração de pagamento e logística',
      icon: '🛒'
    },
    {
      title: 'Consultoria Digital',
      description: 'Estratégia digital, transformação de processos e otimização de operações',
      icon: '🎯'
    },
    {
      title: 'Manutenção e Suporte',
      description: 'Suporte técnico, atualizações e manutenção contínua de sistemas',
      icon: '🔧'
    },
    {
      title: 'Cloud Solutions',
      description: 'Implementação e gerenciamento de infraestrutura em nuvem',
      icon: '☁️'
    }
  ]

  return (
    <div className="servicos">
      <div className="servicos-container">
        <h1>Nossos Serviços</h1>
        <p className="intro">Oferecemos soluções completas em tecnologia para sua empresa</p>
        
        <div className="servicos-grid">
          {servicos.map((servico, index) => (
            <Card
              key={index}
              title={servico.title}
              description={servico.description}
              icon={servico.icon}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
