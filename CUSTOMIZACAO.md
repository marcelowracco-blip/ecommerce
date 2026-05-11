/* ============================================
   GUIA DE CUSTOMIZAÇÃO RÁPIDA
   Como adaptar o projeto para seu negócio
   ============================================ */

/**
 * PASSO 1: MUDAR NOME DA LOJA
 * 
 * Arquivos:
 * - index.html (linha 36)
 * - pages/produtos.html (linha 27)
 * - pages/contato.html (linha 27)
 * 
 * Antes:  <div class="logo">🛍️ TechHub</div>
 * Depois: <div class="logo">👔 MeuStore</div>
 * 
 * Dica: Use emojis relevantes para sua loja
 */

/**
 * PASSO 2: MUDAR CORES
 * 
 * Arquivo: assets/css/style.css (linhas 20-26)
 * 
 * :root {
 *   --cor-primaria: #000;           ← Mudar aqui (preto)
 *   --cor-secundaria: #fff;         ← Mudar aqui (branco)
 *   --cor-destaque: #0066ff;        ← Mudar aqui (azul)
 *   --cor-texto: #333;              ← Mudar aqui
 *   --cor-fundo: #f8f8f8;           ← Mudar aqui
 *   --cor-borda: #ddd;              ← Mudar aqui
 * }
 * 
 * Exemplos de paletas:
 * 
 * VERMELHO (Amazon style):
 * --cor-primaria: #232F3E;
 * --cor-destaque: #FF9900;
 * 
 * VERDE (Natura style):
 * --cor-primaria: #003831;
 * --cor-destaque: #00C366;
 * 
 * ROXO (Fashion):
 * --cor-primaria: #1A0033;
 * --cor-destaque: #9933FF;
 */

/**
 * PASSO 3: ADICIONAR PRODUTOS
 * 
 * Arquivo: assets/js/script.js (linhas 27-77)
 * 
 * const produtos = [
 *   {
 *     id: 1,
 *     nome: 'Headphones Wireless',
 *     categoria: 'eletrônicos',
 *     preco: 299.99,
 *     emoji: '🎧'
 *   },
 *   // ... mais produtos
 * ]
 * 
 * Para ADICIONAR:
 * 
 * {
 *   id: 13,                         ← Número único
 *   nome: 'Meu Novo Produto',       ← Nome exato
 *   categoria: 'calçados',          ← Categoria existente
 *   preco: 89.99,                   ← Preço em reais
 *   emoji: '👟'                     ← Seu emoji
 * }
 * 
 * CATEGORIAS DISPONÍVEIS:
 * - eletrônicos
 * - roupas
 * - calçados
 * - acessórios
 * 
 * ADICIONAR CATEGORIA NOVA:
 * 
 * 1. Em script.js, adicione nova categoria ao produto
 * 2. Em pages/produtos.html, adicione novo checkbox nos filtros:
 * 
 *    <label>
 *      <input type="checkbox" value="sua-categoria">
 *      Sua Categoria
 *    </label>
 */

/**
 * PASSO 4: MUDAR INFORMAÇÕES DE CONTATO
 * 
 * index.html (footer)
 * - Linha 123: contato@techhub.com → seu@email.com
 * - Linha 124: (11) 3000-0000 → seu telefone
 * - Linha 125: São Paulo, SP → sua cidade
 * 
 * pages/produtos.html (footer)
 * - Linhas 81-87: Mesmas alterações
 * 
 * pages/contato.html
 * - Linhas 116: Email
 * - Linhas 123: Telefone
 * - Linhas 130: Endereço
 */

/**
 * PASSO 5: MUDAR BANNER PRINCIPAL
 * 
 * Arquivo: index.html (linhas 54-60)
 * 
 * Antes:
 * <h1>Bem-vindo ao TechHub</h1>
 * <p>Descubra os melhores produtos com tecnologia e estilo...</p>
 * 
 * Depois:
 * <h1>Sua Mensagem Aqui</h1>
 * <p>Descrição dos seus produtos...</p>
 * 
 * DICA: Use palavras que ressoem com seu público-alvo
 */

/**
 * PASSO 6: MUDAR FONTES
 * 
 * Arquivo: assets/css/style.css (linha 44)
 * 
 * Antes:
 * font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
 * 
 * Opções prontas:
 * - Arial, sans-serif                    ← Limpo, simples
 * - 'Courier New', monospace             ← Tech
 * - Georgia, serif                       ← Clássico
 * - 'Trebuchet MS', sans-serif           ← Moderno
 * 
 * GOOGLE FONTS (melhor):
 * 1. Em <head> de todos os HTMLs:
 *    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">
 * 
 * 2. Em style.css:
 *    body { font-family: 'Poppins', sans-serif; }
 */

/**
 * PASSO 7: MUDAR TEXTOS GERAIS
 * 
 * FOOTER - SOBRE A LOJA
 * index.html (linha 102)
 * 
 * FOOTER - LINKS RÁPIDOS
 * index.html (linhas 109-115)
 * - Mude "Sobre" para "FAQ", "Blog", etc
 * - Adicione mais links se quiser
 * 
 * PÁGINA CONTATO - ASSUNTOS
 * pages/contato.html (linhas 78-84)
 * 
 * MENSAGENS DE VALIDAÇÃO
 * assets/js/script.js (linhas 435-460)
 * - Mude textos dos erros
 * - Mude "Mensagem enviada com sucesso!"
 */

/**
 * PASSO 8: MUDAR ANIMAÇÕES
 * 
 * VELOCIDADE DE TRANSIÇÕES
 * style.css (linha 26):
 * --transicao: all 0.3s ease;  ← Mude 0.3s para maior/menor
 * 
 * DURAÇÃO DO BANNER FLOAT
 * style.css (linha 214):
 * animation: float 6s ease-in-out infinite;  ← Mude 6s
 * 
 * TEMPO DO CARRINHO DESLIZAR
 * style.css (linha 618):
 * transition: right 0.3s ease;  ← Mude 0.3s
 * 
 * DICA: Use valores como:
 * - 0.2s = rápido
 * - 0.5s = normal
 * - 0.8s = lento
 * - 1s+ = muito lento
 */

/**
 * PASSO 9: ADICIONAR IMAGENS REAIS
 * 
 * Atualmente o site usa EMOJIS como "imagens"
 * 
 * Para adicionar IMAGENS REAIS:
 * 
 * 1. Crie pasta: ecommerce/assets/images/
 * 
 * 2. Em script.js, mude produto:
 *    Antes: emoji: '🎧'
 *    Depois: imagem: 'assets/images/headphones.jpg'
 * 
 * 3. Em script.js, mude renderização:
 *    Antes: <div class="product-image">${produto.emoji}</div>
 *    Depois: <img src="${produto.imagem}" alt="${produto.nome}">
 * 
 * 4. Em style.css, mude .product-image:
 *    .product-image {
 *      display: block;
 *    }
 *    .product-image img {
 *      width: 100%;
 *      height: 100%;
 *      object-fit: cover;
 *    }
 */

/**
 * PASSO 10: INTEGRAR COM BACKEND
 * 
 * Para conectar com um servidor (Node, PHP, etc):
 * 
 * BUSCAR PRODUTOS DO SERVIDOR:
 * 
 * async function buscarProdutos() {
 *   const response = await fetch('https://seuserver.com/api/produtos');
 *   const dados = await response.json();
 *   window.produtos = dados;
 *   renderizarProdutos(dados);
 * }
 * 
 * ENVIAR FORMULÁRIO:
 * 
 * async function validarFormulario(event) {
 *   // ... validações
 *   
 *   const response = await fetch('https://seuserver.com/api/contato', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({
 *       nome: document.getElementById('nome').value,
 *       email: document.getElementById('email').value,
 *       mensagem: document.getElementById('mensagem').value
 *     })
 *   });
 * }
 * 
 * PROCESSAR PAGAMENTO:
 * 
 * // Usando Stripe, por exemplo
 * const stripe = Stripe('sua-chave-publica');
 * const result = await stripe.confirmCardPayment(
 *   document.getElementById('payment_intent_secret').value
 * );
 */

/**
 * PASSO 11: DEPLOY / COLOCAR ONLINE
 * 
 * OPÇÃO 1: NETLIFY (Grátis, fácil)
 * 1. Vá para https://app.netlify.com
 * 2. Arraste a pasta "ecommerce" para upload
 * 3. Pronto! Link gerado automaticamente
 * 
 * OPÇÃO 2: GITHUB PAGES (Grátis)
 * 1. Crie repositório no GitHub
 * 2. Abra Settings > Pages
 * 3. Selecione branch main
 * 4. URL gerada (seu-usuario.github.io/ecommerce)
 * 
 * OPÇÃO 3: SERVIDOR WEB (Pago)
 * 1. Contrate hospedagem (Hostinger, Bluehost, etc)
 * 2. Use FTP para enviar arquivos
 * 3. Acesse via seu domínio próprio
 * 
 * OPÇÃO 4: VERCEL (Grátis para hobby)
 * 1. Vá para https://vercel.com
 * 2. Conecte seu repositório GitHub
 * 3. Deploy automático a cada push
 */

/**
 * PASSO 12: SEO - OTIMIZAR PARA GOOGLE
 * 
 * Em index.html <head>:
 * 
 * Mudar:
 * <meta name="description" content="TechHub - E-commerce moderno de eletrônicos e acessórios">
 * 
 * Para algo assim:
 * <meta name="description" content="Compre [seus produtos] com segurança. Frete rápido para todo Brasil.">
 * 
 * Adicionar:
 * <meta name="keywords" content="sua-palavra, sua-palavra, sua-palavra">
 * <meta name="author" content="Seu Nome">
 * 
 * Adicionar estruturado (schema.json):
 * <script type="application/ld+json">
 * {
 *   "@context": "https://schema.org",
 *   "@type": "OnlineBusiness",
 *   "name": "Sua Loja",
 *   "url": "https://seusite.com",
 *   "email": "contato@seusite.com"
 * }
 * </script>
 */

/**
 * PASSO 13: ADICIONAR GOOGLE ANALYTICS
 * 
 * 1. Registre em https://analytics.google.com
 * 2. Crie propriedade para seu site
 * 3. Copie o código de rastreamento
 * 4. Cole em <head> de todos os HTMLs, antes de </head>
 * 
 * Exemplo:
 * <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
 * <script>
 *   window.dataLayer = window.dataLayer || [];
 *   function gtag(){dataLayer.push(arguments);}
 *   gtag('js', new Date());
 *   gtag('config', 'GA_ID');
 * </script>
 */

/**
 * CHECKLIST FINAL
 * 
 * ☐ Nome da loja alterado
 * ☐ Cores customizadas
 * ☐ Produtos adicionados
 * ☐ Contato atualizado
 * ☐ Banner personalizado
 * ☐ Fontes alteradas (opcional)
 * ☐ Imagens adicionadas (opcional)
 * ☐ Testado em mobile
 * ☐ Testado em desktop
 * ☐ Testado carrinho
 * ☐ Testado formulário
 * ☐ Testado filtros
 * ☐ Enviado para produção
 * ☐ Google Analytics configurado
 * ☐ SEO otimizado
 */

/**
 * PRECISA DE AJUDA?
 * 
 * Problemas comuns:
 * 
 * 1. Não carrega estilo?
 *    - Verifique caminho do CSS (../assets/css/style.css)
 *    - Limpe cache (Ctrl+Shift+Del)
 * 
 * 2. JavaScript não funciona?
 *    - Verifique caminho do JS (../assets/js/script.js)
 *    - Abra console (F12) para ver erros
 * 
 * 3. Carrinho não persiste?
 *    - LocalStorage pode estar desativado
 *    - Tente em modo incógnito
 * 
 * 4. Formulário não valida?
 *    - Veja console para erros
 *    - Verifique regex do email
 * 
 * 5. Links não funcionam?
 *    - Verifique caminhos relativos
 *    - Use ../ para subir diretórios
 */
