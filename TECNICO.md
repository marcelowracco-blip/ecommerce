/* ============================================
   GUIA TÉCNICO DO ECOMMERCE
   Documentação para Desenvolvedores
   ============================================ */

/**
 * ESTRUTURA DE ARQUIVOS
 * 
 * ecommerce/
 * ├── index.html                    # Página inicial com banner e destaques
 * ├── assets/
 * │   ├── css/
 * │   │   └── style.css             # 850+ linhas, estilos responsivos
 * │   └── js/
 * │       └── script.js             # 500+ linhas, lógica do app
 * ├── pages/
 * │   ├── produtos.html             # Catálogo com filtros
 * │   └── contato.html              # Formulário e validação
 * ├── README.md                     # Documentação principal
 * └── TECNICO.md                    # Este arquivo
 */

/* ============================================
   VARIÁVEIS CSS GLOBAIS
   ============================================ */

/* Cores */
:root {
  --cor-primaria: #000;          /* Preto - backgrounds principais */
  --cor-secundaria: #fff;        /* Branco - texto e backgrounds secundários */
  --cor-destaque: #0066ff;       /* Azul - botões, links, destaque */
  --cor-texto: #333;             /* Cinza escuro - textos */
  --cor-fundo: #f8f8f8;          /* Cinza muito claro - fundos */
  --cor-borda: #ddd;             /* Cinza médio - bordas */
  --transicao: all 0.3s ease;    /* Animações padrão */
}

/* ============================================
   OBJETO PRODUTO
   ============================================ */

/* Cada produto tem esta estrutura:
{
  id: number,                    // ID único
  nome: string,                  // Nome do produto
  categoria: string,             // 'eletrônicos', 'roupas', 'calçados', 'acessórios'
  preco: number,                 // Preço em reais
  emoji: string                  // Ícone visual (usando emoji)
}
*/

// Exemplo de produto:
const produtoExemplo = {
  id: 1,
  nome: 'Headphones Wireless',
  categoria: 'eletrônicos',
  preco: 299.99,
  emoji: '🎧'
};

/* ============================================
   OBJETO ITEM DO CARRINHO
   ============================================ */

/* Cada item no carrinho:
{
  id: number,
  nome: string,
  categoria: string,
  preco: number,
  emoji: string,
  quantidade: number             // Adicionado ao adicionar ao carrinho
}
*/

/* ============================================
   COMPONENTES CSS PRINCIPAIS
   ============================================ */

/**
 * 1. HEADER (NAVEGAÇÃO)
 * 
 * Classes principais:
 * - header: Container do cabeçalho (sticky, z-index: 1000)
 * - logo: Marca da loja (cor destaque)
 * - nav: Menu de navegação
 * - menu-toggle: Hamburguer (display: none desktop, flex mobile)
 * - cart-icon: Ícone do carrinho
 * - cart-count: Badge com quantidade
 * 
 * Comportamentos:
 * - Menu hamburguer ativa em < 768px
 * - Links têm underline animation ao hover
 * - Cartão tem contador de itens
 */

/**
 * 2. BANNER
 * 
 * Classes:
 * - banner: Seção de destaque principal
 * - banner-content: Conteúdo centralizado
 * 
 * Estilos:
 * - Gradient background (preto a cinza)
 * - Animação float no ::before (radial gradient)
 * - Botões com hover effect (translateY)
 */

/**
 * 3. GRID DE PRODUTOS
 * 
 * Classes:
 * - products-grid: Grid responsivo (auto-fit, minmax(250px, 1fr))
 * - product-card: Card individual do produto
 * - product-image: Área de imagem (emoji)
 * - product-info: Informações (nome, preço)
 * 
 * Responsividade:
 * - Desktop: 4 colunas (1200px / 250px)
 * - Tablet: 2-3 colunas
 * - Mobile: 1 coluna
 * 
 * Hover:
 * - Elevação (translateY -10px)
 * - Sombra aumentada (com cor destaque)
 * - Borda destaque
 */

/**
 * 4. FILTROS
 * 
 * Classes:
 * - filters-section: Container de filtros
 * - filter-group: Grupo de checkboxes
 * - filter-group input: Checkbox customizado
 * 
 * Funcionalidade:
 * - Checkboxes com accent-color: var(--cor-destaque)
 * - Multiple select possível
 * - Oculto em mobile (display: none)
 */

/**
 * 5. FORMULÁRIO
 * 
 * Classes:
 * - form-box: Container do formulário
 * - form-group: Grupo de campo + label
 * - form-feedback: Mensagem de erro/sucesso
 * 
 * Validações:
 * - Nome: min 3 caracteres
 * - Email: regex válido
 * - Mensagem: min 10 caracteres
 * 
 * Feedback:
 * - Vermelho (#dc3545) para erro
 * - Verde (#28a745) para sucesso
 */

/**
 * 6. MODAL CARRINHO
 * 
 * Classes:
 * - cart-modal: Painel deslizante (position: fixed, right)
 * - cart-modal.active: Visível (right: 0)
 * - cart-item: Item no carrinho
 * - cart-empty: Mensagem vazia
 * 
 * Animação:
 * - Slide in: transition right 0.3s ease
 * - Desktop: width 400px
 * - Mobile: width 100%
 */

/**
 * 7. FOOTER
 * 
 * Classes:
 * - footer: Container (background primário)
 * - footer-content: Grid de seções
 * - footer-section: Seção individual
 */

/* ============================================
   FUNÇÕES JAVASCRIPT PRINCIPAIS
   ============================================ */

/**
 * INICIALIZAÇÃO
 * 
 * inicializarEventos()
 * - Adiciona listeners a elementos dinâmicos
 * - Menu hamburguer toggle
 * - Carrinho modal
 * - Formulário submit
 * - Filtros change
 * 
 * DOMContentLoaded event
 * - Chama inicializarEventos()
 * - Chama atualizarCarrinho()
 * - Renderiza produtos se na página certa
 */

/**
 * PRODUTOS
 * 
 * renderizarProdutos(produtosParaRenderizar)
 * - Cria HTML dos product-cards
 * - Usa template literals
 * - Adiciona listeners aos botões de compra
 * 
 * renderizarDestaques()
 * - Pega 6 produtos aleatórios
 * - Usa sort() com Math.random()
 */

/**
 * CARRINHO
 * 
 * adicionarAoCarrinho(produtoId)
 * - Encontra produto na array
 * - Incrementa quantidade se existe
 * - Adiciona novo item se não existe
 * - Salva em localStorage
 * - Chama atualizarCarrinho()
 * - Mostra notificação
 * 
 * removerDoCarrinho(produtoId)
 * - Remove item da array (filter)
 * - Salva em localStorage
 * - Chama atualizarCarrinho()
 * 
 * atualizarCarrinho()
 * - Calcula total de itens
 * - Calcula total de preço
 * - Renderiza items no modal
 * - Atualiza badge do carrinho
 * - Atualiza total no footer do carrinho
 */

/**
 * FILTROS
 * 
 * aplicarFiltros()
 * - Pega valores dos checkboxes checked
 * - Filtra array de produtos (filter)
 * - Renderiza produtos filtrados
 * 
 * Lógica:
 * - Se nenhum filtro: mostra todos
 * - Se filtros: mostra apenas categoria selecionada
 */

/**
 * VALIDAÇÃO DE FORMULÁRIO
 * 
 * validarFormulario(event)
 * - event.preventDefault()
 * - Valida cada campo
 * - Mostra feedback se inválido
 * - Submete se válido
 * 
 * Validações:
 * 1. Nome: !trim() || length < 3
 * 2. Email: !trim() || !regex.test()
 * 3. Mensagem: !trim() || length < 10
 * 
 * mostrarFeedback(elemento, mensagem)
 * - Encontra .form-feedback next
 * - Adiciona classe .show
 * 
 * limparFeedback(elemento)
 * - Remove classe .show
 */

/**
 * NOTIFICAÇÕES
 * 
 * mostrarNotificacao(mensagem, tipo)
 * - Cria div.notification
 * - Adiciona tipo (success/error)
 * - Append ao body
 * - Remove após 3 segundos
 * - Animação slideIn/slideOut
 */

/* ============================================
   EVENTOS
   ============================================ */

/**
 * EVENTOS PRINCIPAIS
 * 
 * click .menu-toggle
 * - Toggle classe active
 * - Toggle nav display
 * 
 * click nav a
 * - Remove classe active de menu-toggle
 * - Remove classe active de nav
 * 
 * click .cart-icon
 * - Toggle classe active do cart-modal
 * 
 * click .cart-close
 * - Remove classe active do cart-modal
 * 
 * click fora do carrinho
 * - Remove classe active do cart-modal (delegado)
 * 
 * submit #contactForm
 * - Previne default
 * - Valida cada campo
 * - Mostra feedback ou submete
 * 
 * change .filter-group input
 * - Aplica filtros
 * - Renderiza produtos
 * 
 * click .btn (comprar)
 * - Chama adicionarAoCarrinho()
 * 
 * click .cart-item-remove
 * - Chama removerDoCarrinho()
 */

/* ============================================
   PERSISTÊNCIA COM LOCALSTORAGE
   ============================================ */

/**
 * localStorage.setItem('carrinho', JSON.stringify(carrinho))
 * - Salva array de itens como JSON
 * - Cada vez que carrinho muda
 * 
 * localStorage.getItem('carrinho')
 * - Recupera na inicialização
 * - JSON.parse() para converter
 * - Fallback: [] se null
 * 
 * localStorage.setItem('preferencias', JSON.stringify(preferencias))
 * - Futuro: salvar preferências de usuário
 * - Timestamp de última visita
 */

/* ============================================
   RESPONSIVIDADE
   ============================================ */

/**
 * BREAKPOINTS
 * 
 * Desktop (> 768px)
 * - Menu: display flex normal
 * - Produtos: 3-4 colunas
 * - Carrinho: painel 400px
 * 
 * Tablet (600px - 768px)
 * - Menu: hamburguer ativo
 * - Produtos: 2 colunas
 * - Carrinho: painel 400px
 * 
 * Mobile (< 600px)
 * - Menu: hamburguer em fullscreen
 * - Produtos: 1 coluna
 * - Carrinho: fullscreen (100%)
 * 
 * @media queries principais:
 * - @media (max-width: 768px)
 * - @media (max-width: 600px)
 */

/* ============================================
   ANIMAÇÕES
   ============================================ */

/**
 * @keyframes float
 * - 0%, 100%: translateY(0)
 * - 50%: translateY(20px)
 * - Usado no banner
 * - Duration: 6s infinite
 * 
 * @keyframes slideIn
 * - from: translateX(400px), opacity 0
 * - to: translateX(0), opacity 1
 * - Usado em notificações
 * - Duration: 0.3s
 * 
 * @keyframes slideOut
 * - to: translateX(400px), opacity 0
 * - Usado para sair de notificações
 * - Duration: 0.3s
 * 
 * @keyframes pulse
 * - 0%, 100%: scale(1)
 * - 50%: scale(1.1)
 * - Usado ao adicionar ao carrinho
 * - Duration: 0.5s
 * 
 * Transições (transition)
 * - --transicao: all 0.3s ease
 * - Usado em hover de botões, cards, etc
 */

/* ============================================
   ACESSIBILIDADE
   ============================================ */

/**
 * MELHORIAS IMPLEMENTADAS
 * 
 * 1. Semântica HTML
 * - <header>, <nav>, <section>, <footer>
 * - <form>, <label>, <input>
 * 
 * 2. Cores
 * - Contraste suficiente (preto/branco/azul)
 * - Não apenas cor (também ícones)
 * 
 * 3. Formulário
 * - Labels vinculados com <label for="">
 * - Placeholder descritivo
 * - Feedback de erro visual
 * 
 * 4. Navegação
 * - Menu com links semânticos
 * - Scroll suave automático
 * - Hash navigation (#)
 * 
 * POSSÍVEIS MELHORIAS
 * - ARIA labels
 * - Tab order
 * - Keyboard navigation
 * - Screen reader text
 */

/* ============================================
   PERFORMANCE
   ============================================ */

/**
 * OTIMIZAÇÕES
 * 
 * 1. CSS
 * - Sem @imports (tudo em um arquivo)
 * - Variáveis CSS reutilizadas
 * - Seletores eficientes
 * - Grid e Flexbox (GPU-accelerated)
 * 
 * 2. JavaScript
 * - Delegação de eventos
 * - Document fragments (implícito em innerHTML)
 * - LocalStorage (sem servidor)
 * - Sem minificação (desenvolvimento)
 * 
 * 3. HTML
 * - Favicon inline (data URI)
 * - Scripts no final do body
 * - Meta viewport para mobile
 * 
 * TAMANHO DO ARQUIVO
 * - style.css: ~25 KB
 * - script.js: ~16 KB
 * - Total: ~41 KB (muito leve!)
 */

/* ============================================
   POSSIBILIDADES DE EXTENSÃO
   ============================================ */

/**
 * 1. BACKEND INTEGRATION
 * - fetch() para buscar produtos
 * - POST para enviar formulário
 * - API RESTful
 * 
 * 2. AUTENTICAÇÃO
 * - Login/Cadastro
 * - JWT tokens
 * - Sessão do usuário
 * 
 * 3. PAGAMENTO
 * - Stripe API
 * - PayPal
 * - Cartão de crédito
 * 
 * 4. BUSCA
 * - Input search
 * - Filter() por nome
 * - Autocomplete
 * 
 * 5. WISHLIST
 * - Array separada
 * - LocalStorage
 * - Heart icon toggle
 * 
 * 6. AVALIAÇÕES
 * - Rating stars
 * - Reviews texto
 * - Média de notas
 * 
 * 7. DARK MODE
 * - CSS custom properties toggle
 * - LocalStorage preferência
 * - prefers-color-scheme media query
 */

/* ============================================
   DEBUGGING
   ============================================ */

/**
 * DICAS PARA DEBUGGING
 * 
 * 1. Console
 * - F12 > Console tab
 * - console.log(carrinho)
 * - console.log(produtos)
 * 
 * 2. Devtools
 * - F12 > Elements tab
 * - Inspecione classes e estilos
 * - Teste media queries (Ctrl+Shift+M)
 * 
 * 3. LocalStorage
 * - F12 > Application > LocalStorage
 * - Veja dados persistidos
 * - Delete para limpar
 * 
 * 4. Network
 * - F12 > Network tab
 * - Veja tamanho dos arquivos
 * - Velocidade de carregamento
 * 
 * ERROS COMUNS
 * - Carrinho vazio? Limpe cache
 * - Menu não abre? Verifique z-index
 * - Formulário não valida? Veja console
 */

/* ============================================
   AUTOR & VERSIONAMENTO
   ============================================ */

/**
 * INFORMAÇÕES DO PROJETO
 * 
 * Versão: 1.0
 * Data: Abril de 2026
 * Autor: GitHub Copilot
 * 
 * COMPATIBILIDADE
 * - Chrome 90+
 * - Firefox 88+
 * - Safari 14+
 * - Edge 90+
 * 
 * LINGUAGEM
 * - HTML5
 * - CSS3
 * - JavaScript ES6+
 * 
 * SEM DEPENDÊNCIAS
 * - Nenhuma biblioteca externa
 * - Código vanilla (puro)
 * - Zero npm packages
 */
