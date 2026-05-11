/* ============================================
   ECOMMERCE - FUNCIONALIDADES JAVASCRIPT
   Carrinho, Filtros, Validação e Interações
   ============================================ */

// ============================================
// DADOS DO ECOMMERCE
// ============================================

// Base de dados de produtos
const produtos = [
  {
    id: 1,
    nome: 'Headphones Wireless',
    categoria: 'eletrônicos',
    preco: 299.99,
    emoji: '🎧'
  },
  {
    id: 2,
    nome: 'Smartwatch Ultra',
    categoria: 'eletrônicos',
    preco: 199.99,
    emoji: '⌚'
  },
  {
    id: 3,
    nome: 'Mochila Premium',
    categoria: 'acessórios',
    preco: 149.99,
    emoji: '🎒'
  },
  {
    id: 4,
    nome: 'Bolsa de Couro',
    categoria: 'acessórios',
    preco: 199.99,
    emoji: '👜'
  },
  {
    id: 5,
    nome: 'Tênis Casual',
    categoria: 'calçados',
    preco: 129.99,
    emoji: '👟'
  },
  {
    id: 6,
    nome: 'Jaqueta Jeans',
    categoria: 'roupas',
    preco: 89.99,
    emoji: '🧥'
  },
  {
    id: 7,
    nome: 'Camiseta Premium',
    categoria: 'roupas',
    preco: 49.99,
    emoji: '👕'
  },
  {
    id: 8,
    nome: 'Relógio Elegante',
    categoria: 'eletrônicos',
    preco: 249.99,
    emoji: '⏰'
  },
  {
    id: 9,
    nome: 'Óculos de Sol',
    categoria: 'acessórios',
    preco: 99.99,
    emoji: '🕶️'
  },
  {
    id: 10,
    nome: 'Boné Premium',
    categoria: 'acessórios',
    preco: 39.99,
    emoji: '🧢'
  },
  {
    id: 11,
    nome: 'Luva Premium',
    categoria: 'acessórios',
    preco: 44.99,
    emoji: '🧤'
  },
  {
    id: 12,
    nome: 'Smartphone 5G',
    categoria: 'eletrônicos',
    preco: 899.99,
    emoji: '📱'
  }
];

// Carrinho de compras
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  inicializarEventos();
  atualizarCarrinho();
  
  // Carregar produtos se estiver na página de produtos
  if (document.querySelector('.products-grid')) {
    renderizarProdutos(produtos);
  }
  
  // Carregar destaques se estiver na página inicial
  if (document.querySelector('.featured-section')) {
    renderizarDestaques();
  }
});

// ============================================
// EVENTOS GERAIS
// ============================================

function inicializarEventos() {
  // Menu hamburguer
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      menuToggle.classList.toggle('active');
      nav.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
      });
    });
  }
  
  // Carrinho
  const cartIcon = document.querySelector('.cart-icon');
  const cartModal = document.querySelector('.cart-modal');
  const cartClose = document.querySelector('.cart-close');
  
  if (cartIcon) {
    cartIcon.addEventListener('click', function() {
      if (cartModal) {
        cartModal.classList.toggle('active');
      }
    });
  }
  
  if (cartClose) {
    cartClose.addEventListener('click', function() {
      if (cartModal) {
        cartModal.classList.remove('active');
      }
    });
  }
  
  // Fechar carrinho ao clicar fora
  if (cartModal) {
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.cart-modal') && 
          !event.target.closest('.cart-icon') &&
          !event.target.closest('.header-actions')) {
        cartModal.classList.remove('active');
      }
    });
  }
  
  // Formulário de contato
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', validarFormulario);
  }
  
  // Filtros de produtos
  const filterCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
  filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', aplicarFiltros);
  });
}

// ============================================
// RENDERIZAÇÃO DE PRODUTOS
// ============================================

function renderizarProdutos(produtosParaRenderizar = produtos) {
  const productsGrid = document.querySelector('.products-grid');
  
  if (!productsGrid) return;
  
  productsGrid.innerHTML = '';
  
  if (produtosParaRenderizar.length === 0) {
    productsGrid.innerHTML = '<p class="text-center" style="grid-column: 1/-1; padding: 2rem; color: #999;">Nenhum produto encontrado</p>';
    return;
  }
  
  produtosParaRenderizar.forEach(produto => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">${produto.emoji}</div>
      <div class="product-info">
        <div class="product-category">${produto.categoria}</div>
        <h3 class="product-name">${produto.nome}</h3>
        <p class="product-description">Produto de alta qualidade</p>
        <div class="product-footer">
          <div class="product-price">R$ ${produto.preco.toFixed(2)}</div>
          <button class="btn" onclick="adicionarAoCarrinho(${produto.id})">Comprar</button>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// ============================================
// DESTAQUES DA PÁGINA INICIAL
// ============================================

function renderizarDestaques() {
  const featuredGrid = document.querySelector('.products-grid');
  
  if (!featuredGrid) return;
  
  // Pegar apenas 6 produtos aleatórios para destaques
  const destaques = produtos.sort(() => Math.random() - 0.5).slice(0, 6);
  
  renderizarProdutos(destaques);
}

// ============================================
// CARRINHO DE COMPRAS
// ============================================

function adicionarAoCarrinho(produtoId) {
  const produto = produtos.find(p => p.id === produtoId);
  
  if (!produto) return;
  
  // Verificar se o produto já está no carrinho
  const itemExistente = carrinho.find(item => item.id === produtoId);
  
  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    carrinho.push({
      ...produto,
      quantidade: 1
    });
  }
  
  // Salvar carrinho no localStorage
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  
  atualizarCarrinho();
  mostrarNotificacao(`${produto.nome} adicionado ao carrinho!`, 'success');
  
  // Animar o carrinho
  const cartIcon = document.querySelector('.cart-icon');
  if (cartIcon) {
    cartIcon.style.animation = 'none';
    setTimeout(() => {
      cartIcon.style.animation = 'pulse 0.5s ease';
    }, 10);
  }
}

function removerDoCarrinho(produtoId) {
  carrinho = carrinho.filter(item => item.id !== produtoId);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const cartCount = document.querySelector('.cart-count');
  const cartBody = document.querySelector('.cart-body');
  const cartTotal = document.querySelector('.cart-total');
  
  // Atualizar contador
  let totalItens = 0;
  let totalPreco = 0;
  
  carrinho.forEach(item => {
    totalItens += item.quantidade;
    totalPreco += item.preco * item.quantidade;
  });
  
  if (cartCount) {
    cartCount.textContent = totalItens;
    cartCount.style.display = totalItens > 0 ? 'flex' : 'none';
  }
  
  // Atualizar corpo do carrinho
  if (cartBody) {
    if (carrinho.length === 0) {
      cartBody.innerHTML = '<div class="cart-empty">Seu carrinho está vazio</div>';
    } else {
      cartBody.innerHTML = carrinho.map(item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.nome}</div>
            <div class="cart-item-price">R$ ${(item.preco * item.quantidade).toFixed(2)}</div>
            <small style="color: #999;">Qtd: ${item.quantidade}</small>
          </div>
          <button class="cart-item-remove" onclick="removerDoCarrinho(${item.id})">✕</button>
        </div>
      `).join('');
    }
  }
  
  // Atualizar total
  if (cartTotal) {
    cartTotal.innerHTML = `
      <span>Total:</span>
      <span>R$ ${totalPreco.toFixed(2)}</span>
    `;
  }
}

// ============================================
// FILTROS DE PRODUTOS
// ============================================

function aplicarFiltros() {
  const filtros = [];
  const checkboxes = document.querySelectorAll('.filter-group input[type="checkbox"]:checked');
  
  checkboxes.forEach(checkbox => {
    filtros.push(checkbox.value);
  });
  
  // Se nenhum filtro selecionado, mostrar todos
  let produtosFiltrados = produtos;
  
  if (filtros.length > 0) {
    produtosFiltrados = produtos.filter(produto =>
      filtros.includes(produto.categoria)
    );
  }
  
  renderizarProdutos(produtosFiltrados);
}

// ============================================
// FORMULÁRIO DE CONTATO
// ============================================

function validarFormulario(event) {
  event.preventDefault();
  
  // Limpar feedbacks anteriores
  document.querySelectorAll('.form-feedback').forEach(feedback => {
    feedback.classList.remove('show');
  });
  
  // Pegar valores
  const nome = document.getElementById('nome');
  const email = document.getElementById('email');
  const mensagem = document.getElementById('mensagem');
  
  let formularioValido = true;
  
  // Validar nome
  if (!nome.value.trim()) {
    mostrarFeedback(nome, 'Por favor, insira seu nome');
    formularioValido = false;
  } else if (nome.value.trim().length < 3) {
    mostrarFeedback(nome, 'O nome deve ter pelo menos 3 caracteres');
    formularioValido = false;
  } else {
    limparFeedback(nome);
  }
  
  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    mostrarFeedback(email, 'Por favor, insira seu email');
    formularioValido = false;
  } else if (!emailRegex.test(email.value)) {
    mostrarFeedback(email, 'Por favor, insira um email válido');
    formularioValido = false;
  } else {
    limparFeedback(email);
  }
  
  // Validar mensagem
  if (!mensagem.value.trim()) {
    mostrarFeedback(mensagem, 'Por favor, insira uma mensagem');
    formularioValido = false;
  } else if (mensagem.value.trim().length < 10) {
    mostrarFeedback(mensagem, 'A mensagem deve ter pelo menos 10 caracteres');
    formularioValido = false;
  } else {
    limparFeedback(mensagem);
  }
  
  // Se tudo está válido
  if (formularioValido) {
    mostrarNotificacao('Mensagem enviada com sucesso!', 'success');
    document.getElementById('contactForm').reset();
  }
}

function mostrarFeedback(elemento, mensagem) {
  const feedback = elemento.nextElementSibling;
  if (feedback && feedback.classList.contains('form-feedback')) {
    feedback.textContent = mensagem;
    feedback.classList.add('show');
  }
}

function limparFeedback(elemento) {
  const feedback = elemento.nextElementSibling;
  if (feedback && feedback.classList.contains('form-feedback')) {
    feedback.classList.remove('show');
  }
}

// ============================================
// NOTIFICAÇÕES
// ============================================

function mostrarNotificacao(mensagem, tipo = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${tipo}`;
  notification.textContent = mensagem;
  
  document.body.appendChild(notification);
  
  // Remover após 3 segundos
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Adicionar animação slideOut ao CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }
`;
document.head.appendChild(style);

// ============================================
// SCROLL SUAVE PARA ÂNCORAS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// ============================================
// UTILITÁRIOS
// ============================================

// Função para formatar moeda (já usada em outros lugares)
function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);
}

// Salvar preferências de usuário
function salvarPreferencias() {
  const preferencias = {
    carrinho: carrinho,
    timestamp: new Date().getTime()
  };
  localStorage.setItem('preferencias', JSON.stringify(preferencias));
}

// Carregar preferências de usuário
function carregarPreferencias() {
  const preferencias = JSON.parse(localStorage.getItem('preferencias')) || null;
  return preferencias;
}
