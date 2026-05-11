import './Equipe.css'

export default function Equipe() {
  const membros = [
    {
      nome: 'Luiz',
      cargo: 'CEO & Developer',
      icon: 'DEV'
    },
    {
      nome: 'Yasmin Crisóstomo',
      cargo: 'CTO & Dev Lead',
      icon: 'DEV'
    },
    {
      nome: 'Fernando Costa',
      cargo: 'Full Stack Developer',
      icon: 'DEV'
    }
  ]

  return (
    <div className="equipe">
      <div className="equipe-container">
        <h1>Nossa Equipe</h1>
        <p className="intro">Profissionais experientes e apaixonados por tecnologia</p>
        
        <div className="membros-grid">
          {membros.map((membro, index) => (
            <div key={index} className="membro-card">
              <div className="membro-icon">{membro.icon}</div>
              <h3>{membro.nome}</h3>
              <p>{membro.cargo}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
