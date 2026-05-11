# 🚀 TechPro - SPA com React + React Router

Uma aplicação web moderna (Single Page Application) desenvolvida com **React**, **React Router** e **Vite**, demonstrando boas práticas de organização e componentes reutilizáveis.

## ✨ Características

✅ **5 Páginas Obrigatórias:**
- 🏠 **Home** - Página inicial com hero section e 3 cards de destaques
- ℹ️ **Sobre** - Descrição da empresa, missão, visão e valores
- 🛠️ **Serviços** - 6 serviços com título e descrição (mínimo 4)
- 📞 **Contato** - Informações de contato e formulário funcional
- ⭐ **Equipe** - Página extra com 6 membros da equipe

✅ **Bônus:**
- ❌ **Página 404** - Página de erro com botão para voltar à home
- 📱 **Design Responsivo** - Funciona em desktop, tablet e mobile
- 🎨 **Componentes Reutilizáveis** - Card, Header, Footer
- 🔗 **Navegação sem <a>** - Uso de React Router `<Link>`
- 📦 **Organização** - Estrutura clara em pastas `components/` e `pages/`

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Header.jsx        # Navegação principal
│   ├── Header.css
│   ├── Footer.jsx        # Rodapé
│   ├── Footer.css
│   ├── Card.jsx          # Componente reutilizável
│   └── Card.css
├── pages/
│   ├── Home.jsx          # Página inicial
│   ├── Home.css
│   ├── Sobre.jsx         # Página sobre
│   ├── Sobre.css
│   ├── Servicos.jsx      # Página de serviços
│   ├── Servicos.css
│   ├── Equipe.jsx        # Página extra (equipe)
│   ├── Equipe.css
│   ├── Contato.jsx       # Página de contato
│   ├── Contato.css
│   ├── NotFound.jsx      # Página 404
│   └── NotFound.css
├── App.jsx               # Configuração do React Router
├── App.css
├── main.jsx              # Ponto de entrada
├── index.css             # Estilos globais
└── assets/               # Imagens e recursos
```

## 🎯 Requisitos Atendidos

### ✅ Requisitos Obrigatórios
- [x] Use BrowserRouter
- [x] Navegação sem `<a>` (usando `<Link>`)
- [x] Páginas organizadas em pastas
- [x] Pelo menos 1 componente reutilizável (Card, Header, Footer)
- [x] Menu e rodapé em todas as páginas
- [x] Padrão visual mantido

### ✅ Desafios
- [x] 5 páginas funcionando
- [x] Navegação sem recarregar
- [x] Organização do projeto
- [x] Componentes reutilizados
- [x] Visual organizado

### ✅ Diferenciais
- [x] Página 404
- [x] Uso de `map()` para iterar componentes
- [x] Layout responsivo
- [x] Animações simples (hover effects)

## 🎨 Componentes Principais

### `Card` - Componente Reutilizável
```jsx
<Card 
  title="Desenvolvimento Web"
  description="Websites responsivos..."
  icon="🌐"
/>
```
Usado em **Home** (destaques), **Serviços** e **Equipe** com diferentes dados.

### `Header` - Navegação
- Logo clicável que volta para Home
- Menu com links para todas as páginas
- Estilo sticky (fica no topo)

### `Footer` - Rodapé
- Informações de copyright
- Links de privacidade, termos e contato

## 🚀 Como Rodar

### Pré-requisitos
- Node.js (v14+)
- npm ou yarn

### Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Abrir no navegador
# Acesse: http://localhost:5174 (ou a porta indicada)
```

### Build para Produção

```bash
npm run build
npm run preview
```

## 📄 Páginas Detalhes

### 🏠 Home
- Hero section com título, descrição e CTA button
- 3 cards com ícones e descrições dos destaques
- Grid responsivo

### ℹ️ Sobre
- Descrição geral da empresa
- Seção Missão com objetivo
- Seção Visão com visão de futuro
- Seção Valores com lista de princípios

### 🛠️ Serviços
- 6 serviços listados em grid
- Cada serviço com ícone, título e descrição
- Cards com efeito hover

### 📞 Contato
- Informações de contato (endereço, telefone, email, horário)
- Formulário funcional (nome, email, mensagem)
- Alert confirma recebimento da mensagem
- Layout em duas colunas (responsivo)

### ⭐ Equipe
- 6 membros da equipe
- Cada membro com ícone, nome e cargo
- Cards com efeito hover e elevação

### ❌ 404
- Número "404" grande e destacado
- Mensagem explicativa
- Botão para voltar à Home

## 💡 Tecnologias Utilizadas

- **React** - UI library
- **React Router DOM** - Navegação e roteamento
- **Vite** - Build tool rápido
- **CSS3** - Estilização responsiva
- **JavaScript ES6+** - Linguagem

## 🎨 Design

- **Cores:** Gradiente roxo (#667eea → #764ba2)
- **Font:** System fonts para melhor performance
- **Responsividade:** Mobile-first approach
- **Animações:** Hover effects sutis em cards
- **Ícones:** Emojis para simplicidade visual

## 📱 Responsividade

O projeto é totalmente responsivo com breakpoints em:
- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** 320px - 767px

## ✨ Destaques Implementados

1. **Componentes Reutilizáveis:** Card é usado em múltiplas páginas
2. **Map() Usage:** Iteração de dados em Home, Serviços, Equipe e Contato
3. **Navegação Limpa:** Sem recarregar página, smooth routing
4. **Organização:** Pastas bem estruturadas e nomeação clara
5. **Visual Consistente:** Mesmo padrão em todas as páginas
6. **404 Custom:** Página de erro profissional
7. **Formulário Funcional:** Valida e limpa os dados

## 🔗 Rotas Disponíveis

| Rota | Página | Status |
|------|--------|--------|
| `/` | Home | ✅ |
| `/sobre` | Sobre | ✅ |
| `/servicos` | Serviços | ✅ |
| `/equipe` | Equipe | ✅ |
| `/contato` | Contato | ✅ |
| `*` | 404 | ✅ |

## 📚 Aprendizados Demonstrados

✅ React fundamentals (JSX, Components, State)
✅ React Router (BrowserRouter, Routes, Link)
✅ CSS Grid e Flexbox
✅ Responsive Design
✅ Component Composition
✅ Props drilling
✅ Event handling (onClick, onChange, onSubmit)
✅ Conditional Rendering
✅ Lists e Keys (map)

## 🎓 Próximos Passos (Melhorias Futuras)

- [ ] Adicionar validação mais robusta no formulário
- [ ] Integrar com API backend
- [ ] Adicionar temas (light/dark mode)
- [ ] Melhorar acessibilidade (a11y)
- [ ] Adicionar testes unitários
- [ ] Implementar lazy loading de componentes
- [ ] Adicionar animations com Framer Motion

---

**Desenvolvido com ❤️ usando React + React Router**

