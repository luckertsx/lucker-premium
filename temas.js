// ====== CATÁLOGO PREMIUM POR RAMO ======
// Cada ramo tem: cores, fonte, textos, destaques do topo, produtos/serviços e o módulo interativo.
// Fotos em premium/fotos/<ramo>/<arquivo>.jpg  ·  preços são ilustrativos (o cliente troca depois)
window.TEMAS = {

  /* ---------------- LANCHE ---------------- */
  lanche: {
    modo: "pedido", escuro: true, fonte: "Anton", fonteCss: "Anton",
    cores: { bg: "#0f0d0c", bg2: "#1b1715", ink: "#fff6ea", suave: "#b9a99a", ac: "#ff5a1f", ac2: "#ffc93c", dark: "#ff5a1f", onDark: "#140804" },
    eyebrow: "Chapa quente · feito na hora",
    fundo: "SMASH · XIS · BURGER · ",
    destaques: [
      { nome: "X-Bacon", titulo: "Mordida que <em>estala</em>.", texto: "Pão brioche, carne na chapa, cheddar derretido e bacon crocante.", foto: "02", preco: 32, etiqueta: "R$ 32" },
      { nome: "Combo da Casa", titulo: "Fome de <em>verdade</em>.", texto: "Lanche + batata crocante + refri. O combo que mata qualquer fome.", foto: "09", preco: 45, etiqueta: "R$ 45" },
      { nome: "X-Tudo", titulo: "O <em>completo</em> da casa.", texto: "Duas carnes, ovo, bacon, presunto, queijo, salada e molho especial.", foto: "03", preco: 39, etiqueta: "R$ 39" }
    ],
    faixa: ["🔥 Na chapa", "🍔 Pão brioche", "🍟 Batata crocante", "🛵 Delivery", "💬 Pedido pelo WhatsApp"],
    categorias: [{ id: "burg", nome: "Lanches", foto: "01" }, { id: "porc", nome: "Porções", foto: "05" }, { id: "combo", nome: "Combos", foto: "10" }],
    produtos: [
      { n: "X-Salada", d: "Carne, queijo, alface e tomate", p: 26, f: "01", c: "burg" },
      { n: "X-Bacon", d: "Cheddar e bacon crocante", p: 32, f: "02", c: "burg", tag: "Mais pedido" },
      { n: "X-Tudo", d: "O completo da casa", p: 39, f: "03", c: "burg" },
      { n: "Smash Duplo", d: "2 carnes prensadas e cheddar", p: 34, f: "08", c: "burg", tag: "Novo" },
      { n: "Batata Frita", d: "Porção crocante 400g", p: 24, f: "05", c: "porc" },
      { n: "Fritas com Carne", d: "Batata, iscas e cheddar", p: 42, f: "06", c: "porc" },
      { n: "Frango a Passarinho", d: "Porção 500g", p: 38, f: "07", c: "porc" },
      { n: "Combo Casal", d: "2 lanches + fritas + refri 2L", p: 89, f: "10", c: "combo" }
    ],
    destaque: { eyebrow: "Do seu jeito", titulo: "Monte o lanche <em>dos sonhos</em>.", texto: "Escolha o pão, a carne, o queijo e os extras. A gente monta e entrega quentinho.", foto: "11", botao: "Montar meu lanche" },
    modulo: {
      tipo: "lanche", titulo: "Monte seu lanche", sub: "Toque nos ingredientes pra empilhar. Toque na camada pra tirar.",
      base: 16,
      grupos: [
        { nome: "Carne", itens: [{ n: "Smash 90g", p: 6, cor: "#5a2d1a", h: 18 }, { n: "Artesanal 180g", p: 10, cor: "#4a2414", h: 26 }, { n: "Frango crispy", p: 8, cor: "#d39a4a", h: 22 }] },
        { nome: "Queijo", itens: [{ n: "Cheddar", p: 4, cor: "#ffb020", h: 8 }, { n: "Mussarela", p: 4, cor: "#fff0c2", h: 8 }, { n: "Catupiry", p: 5, cor: "#fffaf0", h: 9 }] },
        { nome: "Extras", itens: [{ n: "Bacon", p: 5, cor: "#b5392a", h: 8 }, { n: "Ovo", p: 3, cor: "#ffd33d", h: 10 }, { n: "Cebola caramelizada", p: 4, cor: "#a8642a", h: 8 }, { n: "Picles", p: 2, cor: "#7aa33a", h: 6 }] },
        { nome: "Salada", itens: [{ n: "Alface", p: 1, cor: "#58b947", h: 8 }, { n: "Tomate", p: 1, cor: "#e2412f", h: 8 }] }
      ]
    }
  },

  /* ---------------- PIZZA ---------------- */
  pizza: {
    modo: "pedido", escuro: false, fonte: "Fraunces", fonteCss: "Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,500",
    cores: { bg: "#f7efe4", bg2: "#ffffff", ink: "#231510", suave: "#7b6457", ac: "#c8361c", ac2: "#2f6b3a", dark: "#231510", onDark: "#f7efe4" },
    eyebrow: "Massa de longa fermentação",
    fundo: "PIZZA · FORNO · MASSA · ",
    destaques: [
      { nome: "Margherita", titulo: "Pizza de <em>verdade</em>.", texto: "Molho de tomate italiano, mussarela, manjericão fresco e azeite.", foto: "01", preco: 69, etiqueta: "R$ 69" },
      { nome: "Do forno", titulo: "Saindo do <em>forno</em>.", texto: "Massa leve, borda aerada e ingredientes escolhidos a dedo.", foto: "03", preco: 79, etiqueta: "R$ 79" },
      { nome: "Família", titulo: "Pra <em>dividir</em>.", texto: "Grande com até 3 sabores, borda recheada e refri 2L.", foto: "10", preco: 99, etiqueta: "R$ 99" }
    ],
    faixa: ["🍕 Massa artesanal", "🔥 Forno quente", "🧀 Borda recheada", "🛵 Entrega rápida", "💬 Peça no WhatsApp"],
    categorias: [{ id: "trad", nome: "Tradicionais", foto: "09" }, { id: "esp", nome: "Especiais", foto: "02" }, { id: "doce", nome: "Doces", foto: "07" }],
    produtos: [
      { n: "Calabresa", d: "Calabresa, cebola e azeitona", p: 59, f: "09", c: "trad" },
      { n: "Margherita", d: "Tomate, mussarela e manjericão", p: 62, f: "01", c: "trad", tag: "Clássica" },
      { n: "Portuguesa", d: "Presunto, ovo, cebola e ervilha", p: 66, f: "10", c: "trad" },
      { n: "Frango com Catupiry", d: "Frango desfiado e catupiry", p: 66, f: "02", c: "esp", tag: "Mais pedida" },
      { n: "Quatro Queijos", d: "Mussarela, provolone, parmesão e gorgonzola", p: 72, f: "05", c: "esp" },
      { n: "Da Casa", d: "Receita secreta do pizzaiolo", p: 79, f: "03", c: "esp" },
      { n: "Chocolate", d: "Chocolate ao leite e granulado", p: 58, f: "07", c: "doce" },
      { n: "Romeu e Julieta", d: "Goiabada e queijo", p: 58, f: "06", c: "doce" }
    ],
    destaque: { eyebrow: "Meio a meio", titulo: "Não consegue <em>escolher</em>?", texto: "Monte sua pizza com dois sabores e veja como fica antes de pedir.", foto: "04", botao: "Montar minha pizza" },
    modulo: {
      tipo: "pizza", titulo: "Monte sua pizza", sub: "Escolha o tamanho, toque numa metade e escolha o sabor.",
      tamanhos: [{ n: "Broto", d: "4 fatias", p: 39 }, { n: "Média", d: "6 fatias", p: 55 }, { n: "Grande", d: "8 fatias", p: 69 }],
      sabores: [
        { n: "Calabresa", p: 0, cor: "#b5392a", top: "#7a1d12" }, { n: "Margherita", p: 0, cor: "#e2412f", top: "#2f8a3a" },
        { n: "Frango Catupiry", p: 4, cor: "#f0dcb0", top: "#d9a24a" }, { n: "Portuguesa", p: 4, cor: "#f3c94a", top: "#3a7d2a" },
        { n: "Quatro Queijos", p: 6, cor: "#ffe7a3", top: "#f2b43c" }, { n: "Pepperoni", p: 6, cor: "#d84a32", top: "#8f2414" },
        { n: "Chocolate", p: 2, cor: "#4a2516", top: "#f5e6c8" }, { n: "Banana Canela", p: 2, cor: "#f7d77a", top: "#9a5a2a" }
      ]
    }
  },

  /* ---------------- MARMITA ---------------- */
  marmita: {
    modo: "pedido", escuro: false, fonte: "DM Serif Display", fonteCss: "DM+Serif+Display:ital@0;1",
    cores: { bg: "#fbf4e8", bg2: "#ffffff", ink: "#2b1a0e", suave: "#7c6650", ac: "#d9480f", ac2: "#3f7d3a", dark: "#2b1a0e", onDark: "#fbf4e8" },
    eyebrow: "Comida caseira · todo dia",
    fundo: "CASEIRA · QUENTINHA · ",
    destaques: [
      { nome: "Marmita do Dia", titulo: "Comida de <em>casa</em>.", texto: "Arroz soltinho, feijão temperado, mistura do dia e salada fresca.", foto: "02", preco: 22, etiqueta: "R$ 22" },
      { nome: "Assados", titulo: "Assado no <em>capricho</em>.", texto: "Frango e costela assados devagar, com aquele tempero de vó.", foto: "01", preco: 28, etiqueta: "R$ 28" },
      { nome: "Fitness", titulo: "Leve e <em>gostosa</em>.", texto: "Sem fritura, com legumes, proteína grelhada e arroz integral.", foto: "05", preco: 24, etiqueta: "R$ 24" }
    ],
    faixa: ["🍛 Feito no dia", "🥗 Salada fresca", "🔥 Quentinha", "🛵 Entrega no almoço", "💬 Pedido pelo WhatsApp"],
    categorias: [{ id: "marm", nome: "Marmitas", foto: "06" }, { id: "ass", nome: "Assados", foto: "01" }, { id: "fit", nome: "Fitness", foto: "04" }],
    produtos: [
      { n: "Marmita P", d: "Arroz, feijão, mistura e salada", p: 18, f: "08", c: "marm" },
      { n: "Marmita M", d: "Com 2 misturas", p: 22, f: "02", c: "marm", tag: "Mais pedida" },
      { n: "Marmita G", d: "Bem servida", p: 26, f: "09", c: "marm" },
      { n: "Kit Semana", d: "5 marmitas congeladas", p: 99, f: "06", c: "marm", tag: "Economize" },
      { n: "Frango Assado", d: "Inteiro, com farofa", p: 49, f: "01", c: "ass" },
      { n: "Costela no Bafo", d: "Porção 1kg", p: 69, f: "03", c: "ass" },
      { n: "Fit Frango", d: "Frango grelhado e legumes", p: 24, f: "05", c: "fit" },
      { n: "Salada Completa", d: "Folhas, grãos e proteína", p: 22, f: "04", c: "fit" }
    ],
    destaque: { eyebrow: "Do seu jeito", titulo: "Monte sua <em>marmita</em>.", texto: "Escolha o tamanho e o que vai em cada divisória. Chega do jeitinho que você gosta.", foto: "07", botao: "Montar minha marmita" },
    modulo: {
      tipo: "marmita", titulo: "Monte sua marmita", sub: "Escolha o tamanho e toque em cada divisória pra montar.",
      tamanhos: [{ n: "P", d: "500g", p: 18 }, { n: "M", d: "750g", p: 22 }, { n: "G", d: "1kg", p: 26 }],
      divisorias: [
        { nome: "Base", itens: [{ n: "Arroz branco", cor: "#f6f1e4" }, { n: "Arroz integral", cor: "#cdb48a" }, { n: "Macarrão", cor: "#f2cf73" }] },
        { nome: "Feijão", itens: [{ n: "Feijão preto", cor: "#2a1f1c" }, { n: "Feijão carioca", cor: "#8a5a3b" }, { n: "Tropeiro", cor: "#b08048" }] },
        { nome: "Mistura", itens: [{ n: "Frango grelhado", cor: "#d9a35a", p: 0 }, { n: "Bife acebolado", cor: "#6b3a22", p: 3 }, { n: "Costela", cor: "#7a3b22", p: 5 }, { n: "Peixe", cor: "#f0e2c4", p: 4 }] },
        { nome: "Acompanha", itens: [{ n: "Salada", cor: "#62b04a" }, { n: "Batata frita", cor: "#f2c14e" }, { n: "Farofa", cor: "#d8b27a" }, { n: "Legumes", cor: "#e98a3a" }] }
      ]
    }
  },

  /* ---------------- DOCE ---------------- */
  doce: {
    modo: "pedido", escuro: false, fonte: "Fraunces", fonteCss: "Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500",
    cores: { bg: "#f7efe4", bg2: "#ffffff", ink: "#2a1610", suave: "#7a6355", ac: "#a3263a", ac2: "#d4a24c", dark: "#2a1610", onDark: "#f7efe4" },
    eyebrow: "Feito à mão · todos os dias",
    fundo: "BRIGADEIRO · BOLO · ",
    destaques: [
      { nome: "Brigadeiro Belga", titulo: "Brigadeiro de <em>verdade</em>.", texto: "Chocolate belga, enrolado na hora e finalizado com granulado crocante.", foto: "brig-1", preco: 4.5, etiqueta: "R$ 4,50" },
      { nome: "Bolo Trufado", titulo: "Bolo que <em>derrete</em>.", texto: "Massa de cacau, recheio trufado e cobertura com morangos frescos.", foto: "bolo-2", preco: 129, etiqueta: "R$ 129" },
      { nome: "Caixa Presente", titulo: "Presente que <em>encanta</em>.", texto: "Bombons sortidos em caixa rígida com laço. Pronta pra entregar.", foto: "bomb-5", preco: 69.9, etiqueta: "R$ 69,90" },
      { nome: "Docinhos de Festa", titulo: "Sua festa <em>completa</em>.", texto: "Cento de docinhos finos em forminhas, do jeito que você quiser.", foto: "brig-4", preco: 180, etiqueta: "R$ 180" }
    ],
    faixa: ["✦ Feito no dia", "✦ Chocolate belga", "✦ Encomendas pra festa", "✦ Pedido pelo WhatsApp"],
    categorias: [{ id: "brig", nome: "Brigadeiros", foto: "brig-3" }, { id: "bomb", nome: "Bombons", foto: "bomb-4" }, { id: "bolo", nome: "Bolos", foto: "bolo-1" }, { id: "festa", nome: "Festa", foto: "bomb-2" }],
    produtos: [
      { n: "Brigadeiro Belga", d: "Chocolate 54% e granulado", p: 4.5, f: "brig-1", c: "brig", tag: "Mais pedido" },
      { n: "Brigadeiro Colorido", d: "Ninho com confeitos", p: 4.5, f: "trufa-1", c: "brig" },
      { n: "Caixa com 12", d: "Sabores sortidos", p: 52, f: "brig-5", c: "brig" },
      { n: "Bombom Frutas Vermelhas", d: "Casca brilhante e recheio cremoso", p: 7.9, f: "bomb-1", c: "bomb", tag: "Novo" },
      { n: "Caixa Presente 16", d: "Bombons finos com laço", p: 69.9, f: "bomb-5", c: "bomb" },
      { n: "Bolo Trufado", d: "Serve 15 pessoas", p: 129, f: "bolo-2", c: "bolo" },
      { n: "Naked Cake", d: "Massa de cacau e morango", p: 149, f: "bolo-3", c: "bolo" },
      { n: "Cento de Docinhos", d: "Forminhas à escolha", p: 180, f: "brig-4", c: "festa" }
    ],
    destaque: { eyebrow: "Pra presentear", titulo: "Uma caixa que <em>fala</em> por você.", texto: "Escolha os sabores, a gente monta, fecha com laço e escreve o cartão.", foto: "bomb-3", botao: "Montar minha caixa" },
    modulo: {
      tipo: "caixa", titulo: "Monte sua caixa", sub: "Escolha o tamanho e toque nos sabores pra encher. Pode repetir!",
      caixas: [6, 12],
      sabores: [
        { n: "Tradicional", p: 4.5, base: "#4a2516", topo: "#2b130b" }, { n: "Ninho", p: 4.5, base: "#f4e9d6", topo: "#fffaf1" },
        { n: "Pistache", p: 5.5, base: "#9bbf6a", topo: "#6f8f3f" }, { n: "Morango", p: 5, base: "#e88aa0", topo: "#c94464" },
        { n: "Maracujá", p: 5, base: "#f2c14e", topo: "#d99a1c" }, { n: "Café", p: 5, base: "#8a5a3b", topo: "#5c3520" },
        { n: "Beijinho", p: 4.5, base: "#fbf6ee", topo: "#e8dcc8" }, { n: "70% Cacau", p: 5.5, base: "#2a120a", topo: "#140704" }
      ]
    }
  },

  /* ---------------- FLORICULTURA ---------------- */
  flor: {
    modo: "pedido", escuro: false, fonte: "Cormorant Garamond", fonteCss: "Cormorant+Garamond:ital,wght@0,500;0,700;1,500",
    cores: { bg: "#f4f6ef", bg2: "#ffffff", ink: "#1d2a1c", suave: "#66735f", ac: "#c2416b", ac2: "#2f6b3a", dark: "#1d2a1c", onDark: "#f4f6ef" },
    eyebrow: "Flores frescas · todo dia",
    fundo: "FLORES · BUQUÊS · ",
    destaques: [
      { nome: "Buquê", titulo: "Flores que <em>falam</em>.", texto: "Buquês montados na hora, com flores frescas e cartão escrito à mão.", foto: "09", preco: 129, etiqueta: "R$ 129" },
      { nome: "Arranjos", titulo: "Casa mais <em>viva</em>.", texto: "Arranjos e vasos pra deixar qualquer canto mais bonito.", foto: "01", preco: 89, etiqueta: "R$ 89" },
      { nome: "Presente", titulo: "Presente <em>perfeito</em>.", texto: "Tulipas, rosas e girassóis com laço e entrega no mesmo dia.", foto: "03", preco: 149, etiqueta: "R$ 149" }
    ],
    faixa: ["🌷 Flores frescas", "💌 Cartão grátis", "🚚 Entrega no mesmo dia", "💐 Buquês sob medida", "💬 Pedido pelo WhatsApp"],
    categorias: [{ id: "buq", nome: "Buquês", foto: "11" }, { id: "arr", nome: "Arranjos", foto: "01" }, { id: "pl", nome: "Plantas", foto: "07" }],
    produtos: [
      { n: "Buquê de Rosas", d: "12 rosas com laço", p: 149, f: "10", c: "buq", tag: "Mais pedido" },
      { n: "Buquê de Tulipas", d: "Tulipas importadas", p: 169, f: "09", c: "buq" },
      { n: "Buquê Campestre", d: "Flores do campo sortidas", p: 99, f: "11", c: "buq" },
      { n: "Tulipas Brancas", d: "Embrulho elegante", p: 129, f: "03", c: "buq" },
      { n: "Arranjo de Mesa", d: "Vaso de vidro", p: 89, f: "01", c: "arr" },
      { n: "Gérberas", d: "Cores vibrantes", p: 69, f: "04", c: "arr" },
      { n: "Costela-de-Adão", d: "Vaso médio", p: 79, f: "07", c: "pl" },
      { n: "Planta Florida", d: "Pra varanda e jardim", p: 59, f: "06", c: "pl" }
    ],
    destaque: { eyebrow: "Sob medida", titulo: "Monte o <em>buquê</em> perfeito.", texto: "Escolha as flores, a cor do papel e escreva o cartão. A gente monta e entrega.", foto: "02", botao: "Montar meu buquê" },
    modulo: {
      tipo: "buque", titulo: "Monte seu buquê", sub: "Toque nas flores pra adicionar. Escolha o papel e escreva o cartão.",
      flores: [
        { n: "Rosa vermelha", e: "🌹", p: 12 }, { n: "Tulipa", e: "🌷", p: 14 }, { n: "Girassol", e: "🌻", p: 10 },
        { n: "Margarida", e: "🌼", p: 6 }, { n: "Flor de cerejeira", e: "🌸", p: 8 }, { n: "Lavanda", e: "🪻", p: 7 }, { n: "Hibisco", e: "🌺", p: 9 }
      ],
      papeis: [{ n: "Kraft", cor: "#c9a77c" }, { n: "Rosa", cor: "#f2b8c6" }, { n: "Preto", cor: "#222" }, { n: "Branco", cor: "#f6f2ea" }],
      max: 20
    }
  },

  /* ---------------- LAVA-CAR ---------------- */
  lava: {
    modo: "agenda", escuro: true, fonte: "Sora", fonteCss: "Sora:wght@500;700;800",
    cores: { bg: "#070d18", bg2: "#0f1a2c", ink: "#eef5ff", suave: "#8ea3bf", ac: "#1fb6ff", ac2: "#7cf0ff", dark: "#1fb6ff", onDark: "#04121f" },
    eyebrow: "Estética automotiva",
    fundo: "BRILHO · ESPUMA · CERA · ",
    destaques: [
      { nome: "Lavação completa", titulo: "Brilho de <em>carro novo</em>.", texto: "Externa com espuma ativa, interna caprichada e pretinho nos pneus.", foto: "09", preco: 60, etiqueta: "a partir de R$ 60" },
      { nome: "Polimento", titulo: "Pintura <em>renovada</em>.", texto: "Polimento técnico que tira riscos leves e devolve o brilho.", foto: "05", preco: 250, etiqueta: "R$ 250" },
      { nome: "Higienização", titulo: "Por dentro <em>também</em>.", texto: "Bancos, carpete e teto higienizados. Cheirinho de novo.", foto: "02", preco: 180, etiqueta: "R$ 180" }
    ],
    faixa: ["🚿 Espuma ativa", "✨ Cera e polimento", "🧽 Higienização interna", "🚗 Leva e traz", "📅 Agende online"],
    categorias: [{ id: "lav", nome: "Lavação", foto: "11" }, { id: "est", nome: "Estética", foto: "06" }, { id: "int", nome: "Interna", foto: "03" }],
    produtos: [
      { n: "Lavação simples", d: "Externa + aspiração · 40min", p: 40, f: "01", c: "lav" },
      { n: "Lavação completa", d: "Externa, interna e pretinho · 1h", p: 60, f: "09", c: "lav", tag: "Mais pedido" },
      { n: "Lavação com cera", d: "Brilho e proteção · 1h30", p: 90, f: "08", c: "lav" },
      { n: "Lavação de motor", d: "Com proteção · 40min", p: 50, f: "04", c: "lav" },
      { n: "Polimento", d: "Remove riscos leves · 4h", p: 250, f: "05", c: "est" },
      { n: "Vitrificação", d: "Proteção por meses · 1 dia", p: 600, f: "06", c: "est", tag: "Premium" },
      { n: "Higienização de bancos", d: "Limpeza profunda · 3h", p: 180, f: "02", c: "int" },
      { n: "Oxi-sanitização", d: "Elimina odores · 1h", p: 80, f: "03", c: "int" }
    ],
    destaque: { eyebrow: "Sem fila", titulo: "Agende e <em>chegue</em> na hora.", texto: "Escolha o serviço, o tamanho do carro e o horário. Seu carro entra direto.", foto: "10", botao: "Agendar agora" },
    modulo: {
      tipo: "agenda", titulo: "Agende sua lavação", sub: "Escolha os serviços, o tamanho do carro, o dia e o horário.",
      opcao: { nome: "Tamanho do carro", itens: [{ n: "Hatch", m: 1 }, { n: "Sedã", m: 1.15 }, { n: "SUV", m: 1.3 }, { n: "Caminhonete", m: 1.45 }] },
      extra: { nome: "Leva e traz", txt: "Buscamos e devolvemos seu carro (+ R$ 20)", p: 20 }
    }
  },

  /* ---------------- BARBEARIA ---------------- */
  barba: {
    modo: "agenda", escuro: true, fonte: "Playfair Display", fonteCss: "Playfair+Display:ital,wght@0,600;0,800;1,600",
    cores: { bg: "#0d0c0b", bg2: "#1a1816", ink: "#f4ede1", suave: "#a39886", ac: "#c8a14a", ac2: "#f0d28a", dark: "#c8a14a", onDark: "#0d0c0b" },
    eyebrow: "Barbearia clássica",
    fundo: "CORTE · BARBA · NAVALHA · ",
    destaques: [
      { nome: "Corte + Barba", titulo: "Respeito na <em>régua</em>.", texto: "Corte na tesoura ou máquina e barba com toalha quente e navalha.", foto: "06", preco: 70, etiqueta: "R$ 70" },
      { nome: "Barba", titulo: "Barba de <em>respeito</em>.", texto: "Toalha quente, óleo, navalha e acabamento impecável.", foto: "05", preco: 35, etiqueta: "R$ 35" },
      { nome: "O ambiente", titulo: "Seu momento, <em>seu ritual</em>.", texto: "Cerveja gelada, boa música e hora marcada sem espera.", foto: "08", preco: 45, etiqueta: "R$ 45" }
    ],
    faixa: ["💈 Hora marcada", "🪒 Navalha e toalha quente", "🍺 Cerveja gelada", "✂️ Degradê na régua", "📅 Agende online"],
    categorias: [{ id: "cab", nome: "Cabelo", foto: "02" }, { id: "bar", nome: "Barba", foto: "03" }, { id: "comb", nome: "Combos", foto: "01" }],
    produtos: [
      { n: "Corte", d: "Máquina e tesoura · 40min", p: 45, f: "02", c: "cab" },
      { n: "Degradê", d: "Navalhado na régua · 45min", p: 50, f: "06", c: "cab", tag: "Mais pedido" },
      { n: "Infantil", d: "Até 12 anos · 30min", p: 35, f: "04", c: "cab" },
      { n: "Barba", d: "Toalha quente e navalha · 30min", p: 35, f: "03", c: "bar" },
      { n: "Pigmentação", d: "Barba ou cabelo · 20min", p: 25, f: "05", c: "bar" },
      { n: "Sobrancelha", d: "Na navalha · 10min", p: 15, f: "09", c: "bar" },
      { n: "Corte + Barba", d: "O combo completo · 1h10", p: 70, f: "01", c: "comb", tag: "Combo" },
      { n: "Dia do Noivo", d: "Corte, barba, limpeza de pele", p: 150, f: "10", c: "comb" }
    ],
    destaque: { eyebrow: "Sem espera", titulo: "Marque seu <em>horário</em>.", texto: "Escolha o serviço, o barbeiro e o horário. Chegou, sentou.", foto: "07", botao: "Agendar agora" },
    modulo: {
      tipo: "agenda", titulo: "Agende seu horário", sub: "Escolha os serviços, o profissional, o dia e o horário.",
      opcao: { nome: "Profissional", itens: [{ n: "Sem preferência", m: 1 }, { n: "Barbeiro 1", m: 1 }, { n: "Barbeiro 2", m: 1 }] }
    }
  },

  /* ---------------- PET ---------------- */
  pet: {
    modo: "agenda", escuro: false, fonte: "Fredoka", fonteCss: "Fredoka:wght@500;600;700",
    cores: { bg: "#fff8f0", bg2: "#ffffff", ink: "#2b1d3a", suave: "#7a6b88", ac: "#7b4ce0", ac2: "#ffb020", dark: "#2b1d3a", onDark: "#fff8f0" },
    eyebrow: "Banho e tosa com carinho",
    fundo: "BANHO · TOSA · CARINHO · ",
    destaques: [
      { nome: "Banho", titulo: "Cheirosinho e <em>feliz</em>.", texto: "Banho com shampoo especial, secagem com carinho e lacinho de brinde.", foto: "08", preco: 50, etiqueta: "a partir de R$ 50" },
      { nome: "Banho e Tosa", titulo: "Tosa no <em>capricho</em>.", texto: "Tosa na máquina ou tesoura, do jeitinho que você pedir.", foto: "12", preco: 80, etiqueta: "a partir de R$ 80" },
      { nome: "Leva e traz", titulo: "A gente <em>busca</em>.", texto: "Buscamos e devolvemos seu pet em casa, sem você sair.", foto: "09", preco: 15, etiqueta: "+ R$ 15" }
    ],
    faixa: ["🛁 Banho especial", "✂️ Tosa na tesoura", "🎀 Lacinho de brinde", "🚐 Leva e traz", "📅 Agende online"],
    categorias: [{ id: "ban", nome: "Banho", foto: "01" }, { id: "tos", nome: "Tosa", foto: "12" }, { id: "cui", nome: "Cuidados", foto: "06" }],
    produtos: [
      { n: "Banho", d: "Shampoo e secagem · 1h", p: 50, f: "01", c: "ban", tag: "Mais pedido" },
      { n: "Banho + Hidratação", d: "Pelagem macia · 1h30", p: 70, f: "05", c: "ban" },
      { n: "Banho e Tosa", d: "Máquina · 2h", p: 80, f: "12", c: "tos" },
      { n: "Tosa na Tesoura", d: "Acabamento especial · 2h30", p: 110, f: "08", c: "tos" },
      { n: "Tosa Higiênica", d: "Patinhas, barriga e rosto · 30min", p: 30, f: "07", c: "tos" },
      { n: "Corte de Unhas", d: "Rápido e com cuidado · 10min", p: 15, f: "03", c: "cui" },
      { n: "Escovação de Dentes", d: "Hálito fresco · 10min", p: 15, f: "06", c: "cui" },
      { n: "Desembolo", d: "Pelos embolados · 1h", p: 40, f: "11", c: "cui" }
    ],
    destaque: { eyebrow: "Sem fila", titulo: "Agende o <em>dia de spa</em>.", texto: "Escolha os serviços, o porte do seu pet e o horário que fica melhor pra você.", foto: "09", botao: "Agendar banho" },
    modulo: {
      tipo: "agenda", titulo: "Agende o banho", sub: "Escolha os serviços, o porte, o dia e o horário.",
      opcao: { nome: "Porte do pet", itens: [{ n: "🐶 Pequeno", m: 1 }, { n: "🐕 Médio", m: 1.3 }, { n: "🐕‍🦺 Grande", m: 1.6 }, { n: "🐈 Gato", m: 1.2 }] },
      extra: { nome: "Leva e traz", txt: "Buscamos e devolvemos seu pet (+ R$ 15)", p: 15 }
    }
  },

  /* ---------------- MECÂNICA ---------------- */
  mec: {
    modo: "agenda", escuro: true, fonte: "Sora", fonteCss: "Sora:wght@500;700;800",
    cores: { bg: "#0f1113", bg2: "#1a1d21", ink: "#f1f3f5", suave: "#98a1ab", ac: "#ff8a00", ac2: "#ffd43b", dark: "#ff8a00", onDark: "#140b00" },
    eyebrow: "Oficina de confiança",
    fundo: "REVISÃO · MOTOR · FREIOS · ",
    destaques: [
      { nome: "Revisão", titulo: "Carro em <em>dia</em>.", texto: "Revisão completa com checklist de 40 itens e orçamento antes de mexer.", foto: "10", preco: 180, etiqueta: "a partir de R$ 180" },
      { nome: "Diagnóstico", titulo: "Luz acesa? A gente <em>descobre</em>.", texto: "Scanner de injeção eletrônica e diagnóstico preciso.", foto: "08", preco: 80, etiqueta: "R$ 80" },
      { nome: "Equipe", titulo: "Mão de obra <em>de verdade</em>.", texto: "Mecânicos experientes, peças de qualidade e garantia no serviço.", foto: "12", preco: 0, etiqueta: "Orçamento grátis" }
    ],
    faixa: ["🔧 Orçamento sem compromisso", "🛠️ Garantia no serviço", "💻 Scanner automotivo", "🚗 Todas as marcas", "📅 Agende online"],
    categorias: [{ id: "rev", nome: "Revisão", foto: "04" }, { id: "fre", nome: "Freios e suspensão", foto: "05" }, { id: "ele", nome: "Elétrica", foto: "08" }],
    produtos: [
      { n: "Troca de óleo", d: "Óleo + filtro · 40min", p: 150, f: "03", c: "rev", tag: "Mais pedido" },
      { n: "Revisão completa", d: "Checklist de 40 itens · 3h", p: 180, f: "10", c: "rev" },
      { n: "Arrefecimento", d: "Radiador e mangueiras", p: 120, f: "06", c: "rev" },
      { n: "Freios", d: "Pastilhas e discos", p: 160, f: "05", c: "fre" },
      { n: "Suspensão", d: "Amortecedores e bandejas", p: 220, f: "07", c: "fre" },
      { n: "Alinhamento", d: "E balanceamento", p: 90, f: "13", c: "fre" },
      { n: "Diagnóstico", d: "Scanner de injeção · 30min", p: 80, f: "08", c: "ele" },
      { n: "Bateria e alternador", d: "Teste e troca", p: 60, f: "04", c: "ele" }
    ],
    destaque: { eyebrow: "Transparência", titulo: "Orçamento <em>antes</em> de mexer.", texto: "Você agenda, a gente avalia e manda o orçamento no WhatsApp. Só faz se aprovar.", foto: "11", botao: "Agendar avaliação" },
    modulo: {
      tipo: "agenda", titulo: "Agende uma avaliação", sub: "Marque o que seu carro precisa, o tipo de veículo e o melhor horário.",
      opcao: { nome: "Veículo", itens: [{ n: "Carro", m: 1 }, { n: "SUV / Pickup", m: 1.2 }, { n: "Utilitário", m: 1.3 }] }
    }
  },

  /* ---------------- BELEZA ---------------- */
  beleza: {
    modo: "agenda", escuro: false, fonte: "Cormorant Garamond", fonteCss: "Cormorant+Garamond:ital,wght@0,500;0,700;1,500",
    cores: { bg: "#fbf3f0", bg2: "#ffffff", ink: "#2a1418", suave: "#82676c", ac: "#b8476b", ac2: "#d9a679", dark: "#2a1418", onDark: "#fbf3f0" },
    eyebrow: "Estúdio de beleza",
    fundo: "BELEZA · CUIDADO · ",
    destaques: [
      { nome: "Maquiagem", titulo: "Sua beleza, <em>realçada</em>.", texto: "Maquiagem social e para eventos, com produtos profissionais.", foto: "09", preco: 150, etiqueta: "R$ 150" },
      { nome: "Noivas", titulo: "O seu <em>grande dia</em>.", texto: "Penteado e maquiagem para noivas, com teste antes do evento.", foto: "05", preco: 450, etiqueta: "a partir de R$ 450" },
      { nome: "Cabelo", titulo: "Cabelo de <em>salão</em>.", texto: "Escova, selamento e coloração com acabamento impecável.", foto: "02", preco: 70, etiqueta: "a partir de R$ 70" }
    ],
    faixa: ["💄 Maquiagem profissional", "👰 Noivas", "💇‍♀️ Escova e selamento", "✨ Sobrancelha", "📅 Agende online"],
    categorias: [{ id: "mak", nome: "Maquiagem", foto: "06" }, { id: "cab", nome: "Cabelo", foto: "02" }, { id: "est", nome: "Estética", foto: "03" }],
    produtos: [
      { n: "Maquiagem social", d: "1h", p: 150, f: "09", c: "mak", tag: "Mais pedido" },
      { n: "Maquiagem noiva", d: "Com teste · 2h", p: 450, f: "05", c: "mak" },
      { n: "Penteado", d: "Eventos · 1h", p: 120, f: "11", c: "cab" },
      { n: "Escova modelada", d: "50min", p: 70, f: "02", c: "cab" },
      { n: "Selamento", d: "Alinhamento e brilho · 2h", p: 180, f: "08", c: "cab" },
      { n: "Design de sobrancelha", d: "Com henna · 40min", p: 50, f: "07", c: "est" },
      { n: "Limpeza de pele", d: "1h30", p: 140, f: "03", c: "est" },
      { n: "Dia da noiva", d: "Pacote completo", p: 890, f: "12", c: "est", tag: "Premium" }
    ],
    destaque: { eyebrow: "Hora marcada", titulo: "Reserve o <em>seu momento</em>.", texto: "Escolha os serviços e o horário. A gente confirma pelo WhatsApp.", foto: "10", botao: "Agendar agora" },
    modulo: { tipo: "agenda", titulo: "Agende seu horário", sub: "Escolha os serviços, o dia e o horário." }
  },

  /* ---------------- MANICURE ---------------- */
  unha: {
    modo: "agenda", escuro: false, fonte: "Cormorant Garamond", fonteCss: "Cormorant+Garamond:ital,wght@0,500;0,700;1,500",
    cores: { bg: "#fff5f7", bg2: "#ffffff", ink: "#2b0f1a", suave: "#8a6672", ac: "#d6336c", ac2: "#f2a7c0", dark: "#2b0f1a", onDark: "#fff5f7" },
    eyebrow: "Esmalteria",
    fundo: "UNHAS · GEL · NAIL ART · ",
    destaques: [
      { nome: "Esmaltação em gel", titulo: "Unhas <em>impecáveis</em>.", texto: "Esmaltação em gel que dura semanas, sem lascar.", foto: "06", preco: 80, etiqueta: "R$ 80" },
      { nome: "Nail art", titulo: "Arte na <em>ponta</em> dos dedos.", texto: "Desenhos, francesinha, pedrarias e o que você imaginar.", foto: "04", preco: 20, etiqueta: "+ R$ 20" },
      { nome: "Pé e mão", titulo: "Seu momento de <em>cuidado</em>.", texto: "Cutilagem caprichada, esmaltação perfeita e um cafezinho.", foto: "01", preco: 55, etiqueta: "R$ 55" }
    ],
    faixa: ["💅 Esmaltação em gel", "✨ Nail art", "🦶 Spa dos pés", "☕ Cafezinho", "📅 Agende online"],
    categorias: [{ id: "man", nome: "Mãos", foto: "08" }, { id: "pe", nome: "Pés", foto: "02" }, { id: "art", nome: "Nail art", foto: "06" }],
    produtos: [
      { n: "Manicure", d: "Cutilagem e esmaltação · 40min", p: 30, f: "01", c: "man" },
      { n: "Pé e mão", d: "O combo · 1h20", p: 55, f: "09", c: "man", tag: "Mais pedido" },
      { n: "Esmaltação em gel", d: "Dura semanas · 1h", p: 80, f: "08", c: "man" },
      { n: "Alongamento", d: "Fibra ou gel · 2h", p: 150, f: "05", c: "man" },
      { n: "Pedicure", d: "Pés renovados · 40min", p: 35, f: "02", c: "pe" },
      { n: "Spa dos pés", d: "Esfoliação e hidratação · 1h", p: 60, f: "10", c: "pe" },
      { n: "Nail art", d: "Por unha decorada", p: 20, f: "06", c: "art" },
      { n: "Francesinha", d: "Clássica ou colorida", p: 15, f: "07", c: "art" }
    ],
    destaque: { eyebrow: "Escolha a cor", titulo: "Teste a cor <em>antes</em>.", texto: "Escolha a cor do esmalte, os serviços e o horário. Chega e já faz.", foto: "03", botao: "Agendar agora" },
    modulo: {
      tipo: "agenda", titulo: "Agende e escolha a cor", sub: "Escolha os serviços, a cor do esmalte, o dia e o horário.",
      cores: ["#c2185b", "#e53935", "#8e0e2e", "#f48fb1", "#f8bbd0", "#ffe0e6", "#d7ccc8", "#6d4c41", "#212121", "#4a148c", "#1565c0", "#00897b"]
    }
  },

  /* ---------------- LAVANDERIA ---------------- */
  lavand: {
    modo: "agenda", escuro: false, fonte: "Sora", fonteCss: "Sora:wght@500;700;800",
    cores: { bg: "#f5f3ff", bg2: "#ffffff", ink: "#1c1640", suave: "#6e6a8f", ac: "#6b4ee6", ac2: "#46c2b7", dark: "#1c1640", onDark: "#f5f3ff" },
    eyebrow: "Lavanderia",
    fundo: "LAVAR · SECAR · PASSAR · ",
    destaques: [
      { nome: "Lavar e secar", titulo: "Roupa limpa, <em>sem esforço</em>.", texto: "Lavamos, secamos e dobramos. Você só busca ou a gente entrega.", foto: "04", preco: 45, etiqueta: "R$ 45 o cesto" },
      { nome: "Edredons", titulo: "Edredom <em>fofinho</em>.", texto: "Edredons, cobertores e travesseiros limpos e cheirosos.", foto: "06", preco: 60, etiqueta: "a partir de R$ 60" },
      { nome: "Coleta", titulo: "A gente <em>busca</em>.", texto: "Agende a coleta e receba tudo limpo em casa.", foto: "03", preco: 0, etiqueta: "Coleta grátis*" }
    ],
    faixa: ["🧺 Lavar e secar", "👔 Passadoria", "🛏️ Edredons", "🚚 Coleta e entrega", "📅 Agende online"],
    categorias: [{ id: "lav", nome: "Lavagem", foto: "01" }, { id: "pas", nome: "Passadoria", foto: "05" }, { id: "esp", nome: "Especiais", foto: "06" }],
    produtos: [
      { n: "Lavar e secar", d: "Cesto até 7kg", p: 45, f: "04", c: "lav", tag: "Mais pedido" },
      { n: "Lavar, secar e dobrar", d: "Cesto até 7kg", p: 55, f: "08", c: "lav" },
      { n: "Lavar e passar", d: "Cesto até 7kg", p: 75, f: "02", c: "pas" },
      { n: "Só passar", d: "Até 20 peças", p: 40, f: "05", c: "pas" },
      { n: "Edredom casal", d: "Lavagem completa", p: 60, f: "06", c: "esp" },
      { n: "Tênis", d: "Higienização · par", p: 45, f: "07", c: "esp" },
      { n: "Roupas delicadas", d: "Lavagem à mão", p: 50, f: "09", c: "esp" },
      { n: "Cortinas", d: "Por metro", p: 25, f: "10", c: "esp" }
    ],
    destaque: { eyebrow: "Sem sair de casa", titulo: "Agende a <em>coleta</em>.", texto: "Escolha os serviços e o horário. A gente busca, lava e devolve.", foto: "07", botao: "Agendar coleta" },
    modulo: {
      tipo: "agenda", titulo: "Agende a coleta", sub: "Escolha os serviços, quantos cestos, o dia e o horário.",
      opcao: { nome: "Quantidade", itens: [{ n: "1 cesto", m: 1 }, { n: "2 cestos", m: 2 }, { n: "3 cestos", m: 3 }] },
      extra: { nome: "Coleta e entrega", txt: "Buscamos e devolvemos em casa (+ R$ 10)", p: 10 }
    }
  }
};
