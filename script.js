// ============================================================================
// 1. DADOS DO CATÁLOGO DE PRODUTOS (15 Eletrônicos com detalhes)
// ============================================================================

const products = [
    { id: 1, name: "Notebook Gamer Alienware M18 R3 (RTX 4090)", price: 21999.00, category: "Notebooks", desc: "A máquina definitiva. Processador Intel Core i9, 64GB de RAM, SSD NVMe de 2TB e placa de vídeo NVIDIA RTX 4090. Tela QHD+ de 18 polegadas a 165Hz.", image: " https://picsum.photos/300/200?random=1", images: ["https://picsum.photos/450/350?random=11", "https://picsum.photos/450/350?random=12", "https://picsum.photos/450/350?random=13"] },
    { id: 2, name: "Smartphone Galaxy S25 Ultra 1TB", price: 8999.00, category: "Smartphones", desc: "Câmera principal de 200MP, S Pen integrada, processador Snapdragon de última geração e 1TB de armazenamento. O auge da tecnologia móvel.", image: "https://picsum.photos/300/200?random=2", images: ["https://picsum.photos/450/350?random=21", "https://picsum.photos/450/350?random=22", "https://picsum.photos/450/350?random=23"] },
    { id: 3, name: "Smartwatch Apple Watch Series 10 Titanium", price: 6199.50, category: "Wearables", desc: "Caixa em titânio, monitoramento de ECG, GPS dual-band e bateria para dois dias. O mais avançado relógio inteligente.", image: "https://picsum.photos/300/200?random=3", images: ["https://picsum.photos/450/350?random=31", "https://picsum.photos/450/350?random=32", "https://picsum.photos/450/350?random=33"] },
    { id: 4, name: "Headphone Sony WH-1000XM6 ANC", price: 2999.00, category: "Áudio", desc: "Cancelamento de Ruído Líder de Mercado, áudio Hi-Res e controle de toque intuitivo. Ideal para o home office e viagens longas.", image: "https://picsum.photos/300/200?random=4", images: ["https://picsum.photos/450/350?random=41", "https://picsum.photos/450/350?random=42", "https://picsum.photos/450/350?random=43"] },
    { id: 5, name: "Console PlayStation 6 Edição Pro", price: 7499.00, category: "Games", desc: "Gráficos a 120fps em 4K, ray tracing de nova geração e SSD customizado para carregamentos instantâneos. Inclui 2 controles DualSense.", image: "https://picsum.photos/300/200?random=5", images: ["https://picsum.photos/450/350?random=51", "https://picsum.photos/450/350?random=52", "https://picsum.photos/450/350?random=53"] },
    { id: 6, name: "Smart TV OLED LG C5 75 polegadas", price: 14500.00, category: "TVs", desc: "Painel OLED EVO, taxa de atualização de 144Hz, e processador α9 Gen 7. Perfeita para cinema em casa.", image: "https://picsum.photos/300/200?random=6", images: ["https://picsum.photos/450/350?random=61", "https://picsum.photos/450/350?random=62", "https://picsum.photos/450/350?random=63"] },
    { id: 7, name: "Tablet iPad Pro M3 13 polegadas", price: 11299.00, category: "Tablets", desc: "Chip M3, tela Ultra Retina XDR e compatibilidade com Magic Keyboard. Poder de desktop na palma da mão.", image: "https://picsum.photos/300/200?random=7", images: ["https://picsum.photos/450/350?random=71", "https://picsum.photos/450/350?random=72", "https://picsum.photos/450/350?random=73"] },
    { id: 8, name: "Câmera Canon EOS R7 Full Frame", price: 12800.00, category: "Fotografia", desc: "Sensor de 45MP, vídeo 8K, e estabilização de imagem no corpo. Foco automático de última geração.", image: "https://picsum.photos/300/200?random=8", images: ["https://picsum.photos/450/350?random=81", "https://picsum.photos/450/350?random=82", "https://picsum.photos/450/350?random=83"] },
    { id: 9, name: "Kit Mesh Wi-Fi 7 TP-Link Deco BE85", price: 4200.00, category: "Redes", desc: "Tecnologia Wi-Fi 7, ultra-velocidade e cobertura de até 700m². Acabe com as zonas mortas de sinal.", image: "https://picsum.photos/300/200?random=9", images: ["https://picsum.photos/450/350?random=91", "https://picsum.photos/450/350?random=92", "https://picsum.photos/450/350?random=93"] },
    { id: 10, name: "Teclado Mecânico Logitech G Pro X TKL", price: 980.00, category: "Acessórios", desc: "Design tenkeyless (sem teclado numérico), switches Gateron Blue e iluminação LIGHTSYNC RGB. Foco em performance.", image: "https://picsum.photos/300/200?random=10", images: ["https://picsum.photos/450/350?random=101", "https://picsum.photos/450/350?random=102", "https://picsum.photos/450/350?random=103"] },
    { id: 11, name: "Mouse Gamer Razer Viper V3 Pro", price: 750.00, category: "Acessórios", desc: "Mouse óptico sem fio ultraleve (55g), sensor Focus Pro 30K DPI. Desenvolvido para e-Sports.", image: "https://picsum.photos/300/200?random=14", images: ["https://picsum.photos/450/350?random=141", "https://picsum.photos/450/350?random=142", "https://picsum.photos/450/350?random=143"] },
    { id: 12, name: "Caixa de Som JBL Boombox 4", price: 3400.00, category: "Áudio", desc: "Potência extrema, 24 horas de bateria, resistente à água e poeira (IP67). O som mais alto da categoria.", image: "https://picsum.photos/300/200?random=15", images: ["https://picsum.photos/450/350?random=151", "https://picsum.photos/450/350?random=152", "https://picsum.photos/450/350?random=153"] },
    { id: 13, name: "Drone DJI Mini 5 Pro", price: 9100.00, category: "Drones", desc: "Peso inferior a 249g, câmera 4K/60fps, detecção de obstáculos em 360° e autonomia de 45 minutos de voo.", image: "https://picsum.photos/300/200?random=16", images: ["https://picsum.photos/450/350?random=161", "https://picsum.photos/450/350?random=162", "https://picsum.photos/450/350?random=163"] },
    { id: 14, name: "Monitor Gamer Samsung Odyssey Neo G9", price: 17999.00, category: "Monitores", desc: "Monitor Curvo 49 polegadas, Mini LED, 240Hz, 1ms e resolução Dual QHD. A imersão em outro nível.", image: "https://picsum.photos/300/200?random=17", images: ["https://picsum.photos/450/350?random=171", "https://picsum.photos/450/350?random=172", "https://picsum.photos/450/350?random=173"] },
    { id: 15, name: "Impressora 3D Creality K1 Max", price: 8500.00, category: "Periféricos", desc: "Impressora de alta velocidade (até 600mm/s), volume de construção grande e calibração automática. Profissional e rápida.", image: "https://picsum.photos/300/200?random=18", images: ["https://picsum.photos/450/350?random=181", "https://picsum.photos/450/350?random=182", "https://picsum.photos/450/350?random=183"] },
    { id: 16, name: "Placa de Vídeo RTX 5080", price: 11500.00, category: "Componentes", desc: "A próxima geração de GPUs, 20GB de VRAM GDDR7. Performance insuperável para 8K gaming.", image: "https://picsum.photos/300/200?random=19", images: ["https://picsum.photos/450/350?random=191", "https://picsum.photos/450/350?random=192", "https://picsum.photos/450/350?random=193"] },
    { id: 17, name: "Cadeira Gamer Ergônomica", price: 1890.00, category: "Acessórios", desc: "Reclinação de 180°, apoio lombar ajustável e material de couro sintético respirável. Conforto total para longas sessões.", image: "https://picsum.photos/300/200?random=20", images: ["https://picsum.photos/450/350?random=201", "https://picsum.photos/450/350?random=202", "https://picsum.photos/450/350?random=203"] },
    { id: 18, name: "Projetor 4K Ultra Curto Alcance", price: 9999.00, category: "TVs", desc: "Projeta imagens 4K de 120 polegadas a poucos centímetros da parede. Tecnologia laser de alto brilho.", image: "https://picsum.photos/300/200?random=21", images: ["https://picsum.photos/450/350?random=211", "https://picsum.photos/450/350?random=212", "https://picsum.photos/450/350?random=213"] },
    { id: 19, name: "SSD Externo SanDisk Extreme Pro 4TB", price: 3500.00, category: "Armazenamento", desc: "Velocidade de leitura de 2000MB/s, resistente a quedas e à água. Perfeito para edição de vídeo e backups.", image: "https://picsum.photos/300/200?random=22", images: ["https://picsum.photos/450/350?random=221", "https://picsum.photos/450/350?random=222", "https://picsum.photos/450/350?random=223"] },
    { id: 20, name: "Webcam Logitech 4K Pro", price: 1150.00, category: "Periféricos", desc: "Resolução 4K Ultra HD, campo de visão ajustável e microfones com redução de ruído. Qualidade profissional para streaming.", image: "https://picsum.photos/300/200?random=23", images: ["https://picsum.photos/450/350?random=231", "https://picsum.photos/450/350?random=232", "https://picsum.photos/450/350?random=233"] }
]; // 20 PRODUTOS

// 2. Variável de Controle da Rota (Simulação de Página Única)
const appContent = document.getElementById('app-content');
let currentProduct = null;

// ============================================================================
// 3. FUNCIONALIDADE: DATA E HORA EM TEMPO REAL
// ============================================================================

/**
 * Atualiza o relógio no rodapé a cada segundo.
 */
function updateLiveDateTime() {
    // 3.1. Cria um novo objeto Date para obter o momento atual
    const now = new Date();
    
    // 3.2. Formata a data (dia da semana, dia, mês, ano)
    const dateOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    // 3.3. Formata a hora (hora, minuto, segundo sem AM/PM)
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    
    const formattedDate = now.toLocaleDateString('pt-BR', dateOptions);
    const formattedTime = now.toLocaleTimeString('pt-BR', timeOptions);
    
    // 3.4. Constrói a string final
    const dateTimeString = `${formattedDate}, ${formattedTime}`;
    
    // 3.5. Injeta a string no elemento HTML
    const dateTimeElement = document.getElementById('live-datetime');
    if (dateTimeElement) {
        dateTimeElement.textContent = dateTimeString;
    }
}

// 3.6. Chama a função imediatamente e depois a cada 1000 milissegundos (1 segundo)
updateLiveDateTime();
setInterval(updateLiveDateTime, 1000);


// ============================================================================
// 4. FUNÇÕES DE ROTEAMENTO (NAVEGAÇÃO SIMULADA)
// ============================================================================

/**
 * Roteador principal: Troca o conteúdo do <main> com base na rota.
 * @param {string} route - A rota desejada ('home', 'products', 'register', 'detail')
 * @param {number} [productId=null] - O ID do produto, se a rota for 'detail'
 */
function navigateTo(route, productId = null) {
    // Limpa o conteúdo atual do container principal
    appContent.innerHTML = ''; 

    // Define a nova rota e, se for 'detail', busca e armazena o produto
    switch (route) {
        case 'home':
            renderHomePage();
            break;
        case 'products':
            renderProductCatalog();
            break;
        case 'register':
            renderRegisterPage();
            break;
        case 'detail':
            currentProduct = products.find(p => p.id === productId);
            if (currentProduct) {
                renderProductDetailPage(currentProduct);
            } else {
                appContent.innerHTML = '<h2 class="product-section-title">Produto não encontrado!</h2>';
            }
            break;
        default:
            renderHomePage();
    }
    // Rola para o topo da página para dar a sensação de navegação
    window.scrollTo(0, 0); 
}

// ============================================================================
// 5. FUNÇÕES DE RENDERIZAÇÃO DE PÁGINAS
// ============================================================================

/**
 * 5.1. Renderiza o conteúdo da Página Inicial (Home).
 */
function renderHomePage() {
    // Produtos em destaque (os 4 primeiros)
    const highlights = products.slice(0, 4).map(renderProductCard).join('');
    // Ofertas Especiais (os próximos 4)
    const offers = products.slice(4, 8).map(renderProductCard).join('');

    appContent.innerHTML = `
        <section class="highlight-banner">
            <h2>🎉 SUPER OFERTAS DE TECNOLOGIA: ATÉ 50% OFF!</h2>
            <p>Frete Grátis acima de R$ 999 em todo o site.</p>
        </section>

        <section>
            <h2 class="product-section-title">✨ Lançamentos e Destaques</h2>
            <div class="product-grid">${highlights}</div>
        </section>
        
        <section>
            <h2 class="product-section-title">💰 Ofertas Relâmpago</h2>
            <div class="product-grid">${offers}</div>
        </section>
        
        <section class="register-promo" style="text-align: center; padding: 30px; background-color: white; border-radius: 8px; margin-top: 30px;">
            <h3>Não perca nada! Receba as melhores ofertas por e-mail.</h3>
            <button class="buy-btn" style="width: 300px; margin-top: 10px;" onclick="navigateTo('register')">Quero me Cadastrar!</button>
        </section>
    `;
}

/**
 * 5.2. Renderiza o Catálogo Completo de Produtos.
 */
function renderProductCatalog() {
    let html = '<h2 class="product-section-title">🛒 Todos os 20 Produtos Disponíveis</h2><div class="product-grid">';
    
    // Loop através de todos os 20 produtos
    products.forEach(product => {
        html += renderProductCard(product);
    });
    
    html += '</div>';
    appContent.innerHTML = html;
}

/**
 * 5.3. Cria o HTML para um único Card de Produto.
 * @param {object} product - O objeto produto do catálogo.
 * @returns {string} O HTML do card.
 */
function renderProductCard(product) {
    // O 'onclick' chama navigateTo com a rota 'detail' e o ID do produto
    return `
        <div class="product-card" onclick="navigateTo('detail', ${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <p class="price">R$ ${product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                <h3>${product.name}</h3>
                <small>Categoria: ${product.category}</small>
            </div>
        </div>
    `;
}

/**
 * 5.4. Renderiza a página de Detalhes de um Produto (Página dedicada).
 * @param {object} product - O objeto produto a ser exibido.
 */
function renderProductDetailPage(product) {
    // 5.4.1. Constrói a galeria de mini-imagens (simulação)
    const galleryHtml = product.images.map(imgUrl => `
        <img src="${imgUrl}" alt="${product.name} - Detalhe" style="width: 80px; height: 80px; object-fit: cover; border-radius: 4px; margin: 5px; cursor: pointer;">
    `).join('');

    // 5.4.2. Constrói a estrutura de detalhes
    appContent.innerHTML = `
        <p style="margin-bottom: 20px;"><a href="#" onclick="navigateTo('products')" style="color: var(--link-color);">← Voltar ao Catálogo</a></p>
        <section class="product-detail">
            <div class="detail-image-gallery">
                <img id="main-product-image" src="${product.images[0]}" alt="${product.name} - Imagem Principal">
                
                <div class="thumbnail-gallery" style="display: flex; gap: 10px; margin-top: 10px;">
                    ${galleryHtml}
                </div>
            </div>
            
            <div class="detail-info">
                <p style="color: #999;">Novo | +500 vendidos</p>
                <h2>${product.name}</h2>
                <span style="background-color: var(--primary-color); padding: 5px 10px; border-radius: 4px; font-weight: bold; color: var(--secondary-color);">🔥 OFERTA EXCLUSIVA</span>
                
                <p class="price" style="margin-top: 20px;">R$ ${product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                <small style="color: #00a650; font-size: 1.1em; font-weight: bold;">em 12x sem juros</small>
                
                <p style="margin-top: 30px; font-weight: bold;">Descrição Detalhada:</p>
                <p class="description">${product.desc}</p>
                
                <button class="buy-btn" onclick="addToCart('${product.name}')">
                    COMPRAR AGORA
                </button>
                <button class="buy-btn" style="background-color: var(--link-color);" onclick="addToCart('${product.name}')">
                    Adicionar ao Carrinho
                </button>
                
                <div id="cart-message"></div>
                
            </div>
        </section>
    `;
}

/**
 * 5.5. Simula a funcionalidade de adicionar ao carrinho.
 * @param {string} productName - Nome do produto.
 */
function addToCart(productName) {
    const messageElement = document.getElementById('cart-message');
    
    // Define a mensagem de sucesso
    messageElement.textContent = `✅ "${productName}" adicionado ao carrinho! (Simulação)`;
    messageElement.style.display = 'block';
    
    // Esconde a mensagem após 3 segundos
    setTimeout(() => {
        messageElement.style.display = 'none';
    }, 3000);
}

/**
 * 5.6. Renderiza a página de Cadastro.
 */
function renderRegisterPage() {
    appContent.innerHTML = `
        <section class="register-form-section">
            <h2>🔒 Crie sua Conta na TechZone</h2>
            <p style="text-align: center; margin-bottom: 20px;">Acesso a ofertas, acompanhamento de pedidos e mais.</p>
            
            <form id="registerForm">
                <div class="form-group">
                    <label for="name">Nome Completo:</label>
                    <input type="text" id="name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="password">Senha (mín. 6 caracteres):</label>
                    <input type="password" id="password" name="password" required minlength="6">
                </div>
                <div class="form-group" style="text-align: center;">
                    <label style="font-size: 0.9em; font-weight: 400;"><input type="checkbox" required> Eu concordo com os Termos de Serviço.</label>
                </div>
                
                <button type="submit" class="submit-button">Criar Minha Conta</button>
            </form>
            
            <div id="form-feedback" style="margin-top: 15px; text-align: center;"></div>
        </section>
    `;
    
    // 5.6.3. Após a renderização, anexa o listener do formulário
    document.getElementById('registerForm').addEventListener('submit', handleRegistration);
}

// ============================================================================
// 6. FUNCIONALIDADE: VALIDAÇÃO E SUBMISSÃO DO CADASTRO
// ============================================================================

/**
 * 6.1. Gerencia a submissão do formulário, realiza validação e exibe feedback.
 * @param {Event} event - O evento de submissão.
 */
function handleRegistration(event) {
    event.preventDefault(); 
    
    const form = event.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const feedback = document.getElementById('form-feedback');
    
    let isValid = true;
    let message = '';

    // Validação: Nome
    if (name.length < 3) {
        isValid = false;
        message += 'O nome deve ter pelo menos 3 caracteres.<br>';
    }

    // Validação: Email (Regex simples)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        isValid = false;
        message += 'O email inserido não é válido.<br>';
    }

    // Validação: Senha (mínimo 6)
    if (password.length < 6) {
        isValid = false;
        message += 'A senha deve ter pelo menos 6 caracteres.<br>';
    }

    // Exibição do Feedback
    if (isValid) {
        feedback.className = '';
        feedback.style.color = '#00a650'; // Verde
        feedback.innerHTML = `🥳 **Sucesso!** O cadastro de **${name}** foi simulado. Você será redirecionado para o login.`;
        form.reset(); // Limpa o formulário
        
        // Simula um redirecionamento após 3 segundos
        setTimeout(() => {
             navigateTo('home');
        }, 3000);

    } else {
        feedback.className = '';
        feedback.style.color = '#dc3545'; // Vermelho
        feedback.innerHTML = `🛑 **Erro no Cadastro:**<br>${message}`;
    }
}

// ============================================================================
// 7. INICIALIZAÇÃO
// ============================================================================

// 7.1. Inicia o site carregando a página inicial ao carregar o script
window.onload = () => {
    navigateTo('home');
};