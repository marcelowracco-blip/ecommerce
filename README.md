# 🛍️ TechHub - E-commerce Moderno

Um site completo de e-commerce desenvolvido com **HTML, CSS e JavaScript puro**, sem dependências externas.

## 📋 Características

✅ **Layout Responsivo** - Funciona perfeitamente em mobile, tablet e desktop  
✅ **Design Minimalista** - Cores preto, branco e azul destaque  
✅ **Menu Hamburguer** - Navegação adaptativa para mobile  
✅ **Carrinho de Compras** - Adicionar/remover produtos com LocalStorage  
✅ **Filtro de Produtos** - Filtre por categoria facilmente  
✅ **Formulário com Validação** - JavaScript puro para validar entrada de dados  
✅ **Animações Suaves** - Hover, transições e efeitos visuais  
✅ **Código Bem Organizado** - HTML, CSS e JS separados e comentados  

---

## 📁 Estrutura do Projeto

```
ecommerce/
├── index.html                 # Página inicial
├── assets/
│   ├── css/
│   │   └── style.css         # Todos os estilos do site
│   └── js/
│       └── script.js         # Toda a lógica JavaScript
└── pages/
    ├── produtos.html         # Página de produtos com filtros
    └── contato.html          # Página de contato com formulário
```

---

## 🎨 Design & Cores

| Elemento | Cor | Código |
|----------|-----|--------|
| Primária | Preto | `#000` |
| Secundária | Branco | `#fff` |
| Destaque | Azul | `#0066ff` |
| Fundo | Cinza Claro | `#f8f8f8` |
| Borda | Cinza | `#ddd` |

---

## 🚀 Como Usar

### 1. Abrir o Site
Abra o arquivo `index.html` em um navegador web moderno.

```bash
# Windows
start ecommerce/index.html

# macOS
open ecommerce/index.html

# Linux
xdg-open ecommerce/index.html
```

### 2. Funcionalidades Principais

#### 🏠 Página Inicial
- Banner com chamada de ação
- Produtos em destaque (aleatórios)
- Seção sobre a loja
- Links de navegação

#### 🛒 Página de Produtos
- Grade de 12 produtos
- Filtro por categoria (eletrônicos, roupas, calçados, acessórios)
- Hover effects nos produtos
- Botão "Comprar" para adicionar ao carrinho

#### 📧 Página de Contato
- Formulário com validação JavaScript
- Campos: Nome, Email, Telefone, Assunto, Mensagem
- Validação em tempo real com feedback visual
- Informações de contato adicionais

#### 🛒 Carrinho de Compras
- Ícone fixo no header
- Abre um painel deslizante
- Mostra quantidade de itens
- Persiste dados usando LocalStorage
- Calcula total automaticamente

---

## 💻 Tecnologias Utilizadas

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica |
| **CSS3** | Estilos, animações e responsividade |
| **JavaScript (ES6)** | Lógica, interatividade e validação |
| **LocalStorage** | Persistência do carrinho |

---

## 🎯 Funcionalidades JavaScript

### Carrinho de Compras
```javascript
adicionarAoCarrinho(produtoId)   // Adiciona produto
removerDoCarrinho(produtoId)     // Remove produto
atualizarCarrinho()              // Atualiza interface
```

### Filtros
```javascript
aplicarFiltros()                 // Filtra produtos por categoria
```

### Validação de Formulário
```javascript
validarFormulario(event)         // Valida form de contato
mostrarFeedback(elemento, msg)   // Mostra erro
```

### Notificações
```javascript
mostrarNotificacao(msg, tipo)    // Exibe notificação tipo success/error
```

---

## 📱 Responsividade

O site é otimizado para:

- **Mobile** (< 600px)
  - Menu hamburguer ativo
  - Produtos em 1 coluna
  - Carrinho em tela cheia

- **Tablet** (600px - 768px)
  - Menu hamburguer ativo
  - Produtos em 2 colunas

- **Desktop** (> 768px)
  - Menu normal
  - Produtos em 3-4 colunas
  - Carrinho em painel lateral

---

## 🔐 Validações do Formulário

✅ **Nome**
- Obrigatório
- Mínimo 3 caracteres

✅ **Email**
- Obrigatório
- Deve ser válido (regex)

✅ **Mensagem**
- Obrigatório
- Mínimo 10 caracteres

---

## 💾 LocalStorage

O carrinho é salvo automaticamente no navegador:

```javascript
localStorage.setItem('carrinho', JSON.stringify(carrinho))
```

**Dados persistidos:**
- ID do produto
- Nome
- Preço
- Quantidade
- Categoria

---

## ⚡ Performance

- ✅ Sem dependências externas (zero overhead)
- ✅ CSS modular e bem organizado
- ✅ JavaScript otimizado e comentado
- ✅ Animações GPU-aceleradas
- ✅ Scroll suave automático
- ✅ Menu responsivo eficiente

---

## 🎨 Customização

### Mudar Cores
Abra `assets/css/style.css` e edite as variáveis CSS:

```css
:root {
  --cor-primaria: #000;      /* Mudar para sua cor */
  --cor-destaque: #0066ff;   /* Azul para outra cor */
}
```

### Adicionar Produtos
Edite `assets/js/script.js` e adicione à array `produtos`:

```javascript
{
  id: 13,
  nome: 'Seu Produto',
  categoria: 'sua-categoria',
  preco: 99.99,
  emoji: '🆕'
}
```

### Mudar Logo
Procure por `🛍️ TechHub` no HTML e substitua o emoji/texto.

---

## 🐛 Troubleshooting

### Carrinho não persiste?
- Verifique se o navegador tem LocalStorage ativado
- Tente limpar cache (Ctrl+Shift+Del)

### Formulário não valida?
- Verifique o console (F12) para erros
- Certifique-se que JavaScript está ativado

### Menu hamburguer não funciona?
- Redimensione a janela do navegador
- Atualize a página

---

## 📈 Melhorias Futuras

- [ ] Integração com API de pagamento (Stripe, PayPal)
- [ ] Sistema de login e cadastro
- [ ] Avaliações de produtos
- [ ] Busca por nome de produto
- [ ] Carrinho salvo por usuário
- [ ] Integração com email (backend)
- [ ] Dark mode toggle
- [ ] Wishlist

---

## 📄 Licença

Este projeto é código aberto para fins educacionais.

---

## 👨‍💻 Desenvolvido com ❤️

Criado para demonstrar um e-commerce moderno com tecnologias web puras.

**Público-alvo:** Jovens adultos (18-35 anos)

---

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto:

- 📧 Email: contato@techhub.com
- 📱 Telefone: (11) 3000-0000

---

**Versão:** 1.0  
**Última atualização:** Abril de 2026  
**Compatibilidade:** Chrome, Firefox, Safari, Edge (versões modernas)
