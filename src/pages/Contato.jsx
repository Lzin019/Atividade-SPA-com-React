import { useState } from 'react'
import './Contato.css'

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Obrigado ${formData.nome}! Sua mensagem foi recebida.`)
    setFormData({ nome: '', email: '', mensagem: '' })
  }

  return (
    <div className="contato">
      <div className="contato-container">
        <h1>Entre em Contato</h1>

        <div className="contato-content">
          <section className="info-contato">
            <h2>Informações de Contato</h2>
            
            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <h3>Endereço</h3>
                <p>Rua Tecnologia, 123 - Centro</p>
                <p>São Paulo, SP - Brasil</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">📞</span>
              <div>
                <h3>Telefone</h3>
                <p>(11) 3000-0000</p>
                <p>(11) 9 9999-9999</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">✉️</span>
              <div>
                <h3>Email</h3>
                <p>contato@techpro.com.br</p>
                <p>suporte@techpro.com.br</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">⏰</span>
              <div>
                <h3>Horário de Atendimento</h3>
                <p>Segunda a Sexta: 08:00 - 18:00</p>
                <p>Sábado: 09:00 - 13:00</p>
              </div>
            </div>
          </section>

          <section className="formulario-contato">
            <h2>Envie-nos uma Mensagem</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nome">Nome</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  placeholder="Seu nome"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="seu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="mensagem">Mensagem</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Digite sua mensagem aqui..."
                ></textarea>
              </div>

              <button type="submit" className="btn-submit">Enviar Mensagem</button>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}
