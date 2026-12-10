/* Nham Nham — dados do plano semanal (convertido do PDF "My Food Weekly Calendar") */
window.NHAM = (() => {
  const C = "https://www.continente.pt/dw/image/v2/BDVS_PRD/on/demandware.static/-/Sites-col-master-catalog/default/";
  const P = (path) => C + path + "?sw=300&sh=300";

  const SLOTS = {
    bf: { label: "Pequeno-almoço", emoji: "☀️" },
    lu: { label: "Almoço", emoji: "🍝" },
    s1: { label: "Lanche", emoji: "🍓" },
    s2: { label: "Lanche 2", emoji: "🥚" },
    di: { label: "Jantar", emoji: "🌙" },
    ce: { label: "Ceia", emoji: "🍵" },
  };
  const ORDER = ["bf", "lu", "s1", "s2", "di", "ce"];

  // Receitas (do PDF)
  const R = {
    bolonhesa: [
      "Pique a cebola e os dentes de alho.",
      "Num tacho, coloque um fio de azeite, junte a cebola, o alho e a cenoura ralada e deixe refogar cerca de 5 minutos.",
      "Acrescente a carne picada, tempere com sal, pimenta, paprika, alho e cebola em pó e deixe cozinhar até a carne ficar douradinha.",
      "Adicione o vinho branco e deixe evaporar 2 minutos. Junte o tomate triturado, a polpa de tomate, a folha de louro e os orégãos. Mexa, tape parcialmente e deixe cozinhar em lume brando 30 a 40 minutos, mexendo de vez em quando.",
      "Entretanto, coza o esparguete em água a ferver com sal. Escorra e sirva com o molho por cima.",
      "Finalize com queijo parmesão ralado.",
    ],
    alfredo: [
      "Cozer a massa e reservar um pouco da água da cozedura.",
      "Temperar a vazia com sal e pimenta. Numa frigideira bem quente, com um pouco de manteiga, selar o bife dos dois lados.",
      "Retirar o bife e deixar repousar 5 minutos antes de cortar em tiras.",
      "Na mesma frigideira, juntar a restante manteiga e o alho picado. Deixar dourar ligeiramente, juntar as natas e envolver.",
      "Adicionar o parmesão e misturar. Se necessário, juntar um pouco da água da massa.",
      "Juntar a massa ao molho e misturar bem até ficar completamente envolvida.",
    ],
    wrapFrango: [
      "Cortar o peito de frango aos pedaços e temperar com paprika, alho, sal e pimenta.",
      "Adicionar um pouco de azeite e cozinhar o frango.",
      "Molho: alourar a cebola roxa e o alho, juntar o concentrado de tomate, a manteiga, as natas, a água, os cominhos, a paprika e a pimenta.",
      "Envolver o frango cozinhado no molho.",
      "Pôr mozzarella no wrap, depois o frango com o molho, coentros frescos e um resto de cebola roxa picada.",
      "Passar o wrap na frigideira para dourar um pouco.",
    ],
    fusilli: [
      "Cozer o peito de frango em água e sal durante 15 minutos. Retirar, desfiar em pedaços pequenos, temperar com pimenta e reservar.",
      "Cozer o fusilli e reservar um pouco da água da cozedura.",
      "Molho: manteiga e alho picado, juntar os cogumelos e cozinhar 5 minutos. Acrescentar as natas e mexer. Juntar o parmesão, pimenta e sal e deixar engrossar em lume brando 4 minutos.",
      "Adicionar o frango desfiado e as azeitonas pretas, juntar a massa e envolver muito bem.",
      "Juntar a água da cozedura.",
      "Polvilhar com parmesão e orégãos ou salsa picada.",
    ],
    burrata: [
      "Cozer a massa (conchas ou a que preferires).",
      "Manteiga na frigideira com massa de alho, chili flakes e pimenta preta.",
      "Juntar os tomates cherry e espremê-los um pouco, depois o concentrado de tomate e as natas.",
      "Pôr a massa dentro do molho.",
      "Espalhar a burrata por cima aos poucos.",
      "Terminar com manjericão.",
    ],
    club: [
      "Torrar o pão (sourdough) em manteiga.",
      "Maionese dos dois lados.",
      "Fiambre bom, abacate, rodelas de tomate e alface.",
      "Montar e cortar ao meio!",
    ],
  };

  const m = (slot, title, kcal, ing, extra = {}) => ({ slot, title, kcal, ing, ...extra });

  const DAYS = [
    { // Segunda
      tasks: ["Descongelar 1 posta de salmão"],
      meals: [
        m("bf", "Wrap de fiambre e cheddar com frutos vermelhos", 500, ["1 wrap", "3 fatias de fiambre", "1 fatia e meia de queijo cheddar", "10 framboesas e 22 mirtilos", "22 g de mix de frutos secos"]),
        m("lu", "Esparguete à bolonhesa", 545, ["100 g carne picada de vaca", "75 g tomate triturado", "25 g cebola", "5 g azeite", "80 g esparguete cru", "100 g brócolos", "Alho e temperos"], { recipe: R.bolonhesa }),
        m("s1", "Starbucks + bolo de cenoura com chocolate", 490, ["½ caneca de bebida Starbucks", "1 fatia de bolo de cenoura com chocolate", "3 morangos"]),
        m("s2", "Ovos cozidos com torrada", 250, ["2 ovos cozidos", "1 torrada com manteiga"]),
        m("di", "Arroz com carne picada à bolonhesa", 525, ["100 g carne picada de vaca", "75 g tomate triturado", "25 g cebola", "5 g azeite", "80 g arroz cru", "Algumas lascas de pepino", "Alho e temperos"], { recipe: R.bolonhesa, note: "Faz o dobro do molho ao almoço e guarda metade para o jantar." }),
        m("ce", "Iogurte com kiwi e mel", 130, ["1 kiwi", "1 iogurte natural com mel"]),
      ],
    },
    { // Terça
      tasks: ["Descongelar bife de vaca", "Descongelar 1 peito de frango"],
      meals: [
        m("bf", "Overnight oats de manteiga de amendoim", 500, ["60 g aveia", "10 g mel", "15 g manteiga de amendoim", "30 g whey", "75 g leite"]),
        m("lu", "Salmão com arroz e espargos", 420, ["1 posta de salmão (125 g)", "80 g arroz", "5 espargos", "5 g manteiga"]),
        m("s1", "Iogurte com banana, PB e pepitas", 380, ["150 g iogurte natural", "1 banana média", "1 c. sopa de manteiga de amendoim", "1 c. sopa de pepitas de chocolate"]),
        m("s2", "Ovos cozidos com torrada", 250, ["2 ovos cozidos", "1 torrada com manteiga"]),
        m("di", "Wrap de frango crispy", 565, ["60 g tortilla / wrap grande", "100 g frango crispy American style (2 pedaços)", "20 g queijo cheddar", "15 g maionese", "20 g alface cortada"]),
        m("ce", "Cenoura com dip de Fresquinho", 130, ["1 cenoura", "Dip de Fresquinho"]),
      ],
    },
    { // Quarta
      tasks: ["Descongelar pernas de frango"],
      meals: [
        m("bf", "Lunch box de ovos, fiambre e tangerinas", 500, ["2 ovos cozidos com pimenta preta e sal", "Rúcula fresca", "2 tangerinas", "4 fatias de fiambre e queijo", "4 tomates cherry e rúcula", "1 colher de azeite para regar"]),
        m("lu", "Bife de vazia com fettuccine alfredo", 680, ["270 g bife de vazia de novilho", "200 g fettuccine", "30 g manteiga", "50 g queijo parmesão ralado", "50 ml natas", "10 g alho picado", "Sal e pimenta a gosto"], { recipe: R.alfredo }),
        m("s1", "Torradas de brioche com banana e morango", 435, ["80 g pão brioche doce (2 fatias)", "60 g banana fatiada", "50 g morangos fatiados", "15 g manteiga de amendoim", "15 g Nutella"]),
        m("s2", "Pudim de chia com frutos vermelhos", 213, ["110 g pudim de chia", "4 morangos", "50 g iogurte", "20 mirtilos"]),
        m("di", "Wrap de frango cremoso", 565, ["230 g peito de frango", "50 ml natas para culinária", "47 ml água", "27 g mozzarella ralada", "3,3 g manteiga", "1 wrap de tortilha branco grande", "⅓ cebola roxa picada", "1 dente de alho ralado", "⅔ c. chá paprika, ⅓ c. chá cominhos, ⅓ c. chá massa de pimentão, 1 pitada de alho em pó, sal e pimenta", "½ c. sopa concentrado de tomate", "½ c. chá azeite", "2 c. chá coentros frescos"], { recipe: R.wrapFrango }),
        m("ce", "Batido tropical", 230, ["150 g mix de fruta (ananás, papaia e manga)", "200 ml leite sem lactose", "20 g leite condensado (1 c. sopa)"]),
      ],
    },
    { // Quinta
      tasks: ["Descongelar bifes de porco", "Descongelar 2 brownies"],
      meals: [
        m("bf", "Overnight oats de Biscoff", 500, ["60 g aveia", "10 g mel", "15 g manteiga de amendoim", "30 g whey", "75 g leite", "3 bolachas Biscoff (2 esmagadas na massa + 1 no topo)"]),
        m("lu", "Fusilli cremoso com frango e cogumelos", 750, ["200 g fusilli", "200 g peito de frango", "100 g cogumelos laminados", "50 g azeitonas pretas", "200 ml natas", "1 colher de manteiga", "1 dente de alho picado", "40 g queijo parmesão ralado", "Sal, pimenta, azeite e orégãos"], { recipe: R.fusilli }),
        m("s1", "Iogurte com kiwi e granola", 380, ["1 kiwi", "30 g flocos de aveia", "20 g granola / muesli de chocolate", "150 g iogurte"]),
        m("s2", "Ovos cozidos com pepino", 250, ["2 ovos cozidos", "½ pepino", "Temperos"]),
        m("di", "Fusilli cremoso com frango e cogumelos", 750, ["200 g fusilli", "200 g peito de frango", "100 g cogumelos laminados", "50 g azeitonas pretas", "200 ml natas", "1 colher de manteiga", "1 dente de alho picado", "40 g queijo parmesão ralado", "Sal, pimenta, azeite e orégãos"], { recipe: R.fusilli, note: "É igual ao almoço: cozinha as duas doses de uma vez." }),
        m("ce", "Batido de frutos vermelhos", 200, ["150 g mix de frutos vermelhos", "200 ml leite sem lactose", "20 g leite condensado (1 c. sopa)"]),
      ],
    },
    { // Sexta
      tasks: ["Fazer snack de morango com Nutella e peanut butter"],
      meals: [
        m("bf", "Ovos mexidos com abacate e fruta", 405, ["2 a 3 ovos mexidos", "4 fatias de laranja", "½ abacate", "5 framboesas", "15 mirtilos"]),
        m("lu", "Massa de tomate picante com burrata", 498, ["120 g massa", "80 g queijo burrata", "80 g tomates cherry", "2 g manjericão fresco"], { recipe: R.burrata }),
        m("s1", "Ovos com pimento e queijo creme", 295, ["2 ovos médios", "80 g pimento vermelho", "50 g queijo creme tipo Philadelphia"]),
        m("s2", "Banana com PB, morango e chocolate", 380, ["1 banana média", "2 c. sopa de manteiga de amendoim", "30 g morangos", "15 g pepitas de chocolate"], { estimate: true }),
        m("di", "Bifes de porco com molho de cogumelos e arroz", 534, ["180 g arroz branco cozido", "130 g bifes de porco com molho cremoso de cogumelos", "40 g molho extra (em taça)"]),
        m("ce", "Brownies", 522, ["2 brownies"]),
      ],
    },
    { // Sábado
      tasks: ["Fazer iogurte com bolacha Biscoff"],
      meals: [
        m("bf", "Ovos mexidos com mini mozzarella e cherry", 500, ["2 a 3 ovos mexidos", "80 g mini queijos mozzarella", "60 g tomate cherry"]),
        m("lu", "Taco Bell (refeição fora)", 500, ["Taco Bell ou outra coisa — dia livre 🌮"], { out: true }),
        m("s1", "Ovos mexidos com morango e abacate", 380, ["2 ovos mexidos", "80 g morangos fatiados", "50 g abacate (⅓ de abacate médio)"]),
        m("s2", "Morangos com chocolate e PB", 240, ["80 g morangos", "20 g chocolate negro derretido", "15 g manteiga de amendoim", "3 g coco ralado"]),
        m("di", "Sandes de frango com queijo e azeitonas", 280, ["110 g pão rústico / carcaça grande", "110 g bifana ou peito de frango grelhado", "40 g queijo derretido", "15 g azeitonas pretas fatiadas"]),
        m("ce", "Iogurte grego com granola, PB e mirtilos", 340, ["150 g iogurte grego / natural", "30 g granola / aveia crocante", "15 g manteiga de amendoim (~1 c. sopa)", "40 g mirtilos frescos", "Canela"]),
      ],
    },
    { // Domingo
      tasks: ["Fazer 3 overnight oats", "Fazer bolo", "Cortar cebola"],
      meals: [
        m("bf", "Iogurte grego com arroz tufado e mirtilos", 200, ["150 g iogurte grego / natural", "20 g arroz tufado de cacau", "30 g mirtilos"]),
        m("lu", "Sandes de atum ou frango", 385, ["70 g pão normal fatiado (2 fatias)", "100 g pasta de atum/frango com maionese", "Vegetais: tomate, alface, cebola, aipo"]),
        m("s1", "Torradas de abacate com ovo estrelado", 385, ["2 metades de pão de forma", "50 g abacate esmagado", "2 ovos estrelados", "80 g morangos frescos fatiados"]),
        m("s2", "Box de iogurte grego e ovos", 390, ["2 ovos cozidos", "Sriracha ou molho picante", "Iogurte grego com mel e canela", "Frutos vermelhos (framboesas e mirtilos)", "Granola (porção pequena no fundo)"]),
        m("di", "Club sandwich de fiambre e abacate", 600, ["Pão bom fatiado", "Maionese", "Fiambre", "Abacate", "Tomate", "Alface"], { recipe: R.club }),
        m("ce", "Castanhas, banana e chocolate", 395, ["6 castanhas", "1 banana", "2 pedaços de chocolate"]),
      ],
    },
  ];
  // Ligar fotos (recortadas do PDF)
  DAYS.forEach((d, i) => d.meals.forEach((ml) => { ml.img = `meals/d${i + 1}-${ml.slot}.jpg`; }));

  const SNACKS = [
    { id: "babybel", name: "Queijo Babybel", portion: "1 queijinho (20 g)", kcal: 61, img: P("dw2a54c86e/images/col/762/7620508-topshot.png") },
    { id: "brownie", name: "Yummy Brownie Continente", portion: "1 brownie (~55 g)", kcal: 264, img: P("dwceb0eddd/images/col/864/8647224-frente.jpg") },
    { id: "pure", name: "Puré de Fruta Maçã e Pera", portion: "1 pote (95 g)", kcal: 48, img: P("dw3df3aaa6/images/col/741/7410173-frente.jpg") },
    { id: "mythos", name: "Iogurte Grego Mythos Baunilha com morangos", portion: "1 iogurte (115 g) + 5 morangos", kcal: 175, img: P("dw845fa3a9/images/col/896/8966564-frente.jpg") },
    { id: "castanha", name: "Castanha na Hora Monsurgel", portion: "1 saco (100 g)", kcal: 167, img: P("dwf66c54bc/images/col/765/7656239-frente.jpg") },
    { id: "mrcheese", name: "Mozzarella em Palitos Mr Cheese", portion: "1 palito (20 g)", kcal: 60, img: P("dw4ca879f9/images/col/888/8885513-frente.jpg") },
    { id: "tuc", name: "Bolachas Cracker Tuc", portion: "1 pacotinho (31 g)", kcal: 144, img: P("dw259ed6df/images/col/499/4999431-frente.jpg") },
    { id: "nutellab", name: "Bolachas Nutella", portion: "2 bolachas (~28 g)", kcal: 141, img: P("dw96d618fd/images/col/749/7499807-frente.jpg") },
  ];

  const SECTIONS = [
    { id: "fruta", label: "Frutas e legumes", emoji: "🥬" },
    { id: "talho", label: "Talho e peixaria", emoji: "🥩" },
    { id: "lacticinios", label: "Laticínios e ovos", emoji: "🥚" },
    { id: "padaria", label: "Padaria", emoji: "🥖" },
    { id: "mercearia", label: "Mercearia", emoji: "🥫" },
    { id: "congelados", label: "Congelados", emoji: "❄️" },
    { id: "despensa", label: "Básicos da despensa", emoji: "🧂" },
  ];

  const s = (id, sec, name, qty, img, uses, extra = {}) => ({ id, sec, name, qty, img: img ? (img.startsWith("dw") ? P(img) : img) : null, uses, ...extra });
  const SHOP = [
    s("morangos", "fruta", "Morangos", "2 caixas (~450 g)", "dw3944c107/images/col/584/5845080-cima.jpg", "Seg, Qua, Sex, Sáb, Dom"),
    s("mirtilos", "fruta", "Mirtilos", "1 caixa (~150 g)", "dw8525e9e1/images/col/844/8440878-frente.jpg", "Seg, Qua, Sex, Sáb, Dom"),
    s("framboesas", "fruta", "Framboesas", "1 caixa", "dwdc27df0b/images/col/762/7622290-topshot.jpg", "Seg, Sex, Dom"),
    s("bananas", "fruta", "Bananas", "4", "dwcd554331/images/col/259/2597619-frente.jpg", "Ter, Qua, Sex, Dom"),
    s("kiwis", "fruta", "Kiwis", "2", "dw3fa7060a/images/col/764/7640212-topshot.jpg", "Seg, Qui"),
    s("tangerinas", "fruta", "Tangerinas", "2", "dwcdd89731/images/col/216/2165762-cima.jpg", "Qua"),
    s("laranja", "fruta", "Laranja", "1", "dwe54926ef/images/col/871/8714506-frente.png", "Sex"),
    s("abacate", "fruta", "Abacates", "2", "dw47f75a12/images/col/754/7544021-frente.jpg", "Sex, Sáb, Dom"),
    s("cherry", "fruta", "Tomate cherry", "1 caixa (250 g)", "dw14a65b8a/images/col/763/7630607-frente.jpg", "Qua, Sex, Sáb"),
    s("tomate", "fruta", "Tomate", "2", "dw6a1b00e1/images/col/207/2076838-frente.jpg", "Dom"),
    s("alface", "fruta", "Alface", "1", "dw458b07a8/images/col/811/8112513-frente.jpg", "Ter, Dom"),
    s("rucula", "fruta", "Rúcula", "1 saco", "dwa5d71351/images/col/272/2729169-frente.jpg", "Qua"),
    s("pepino", "fruta", "Pepino", "1", "dwd2050b8a/images/col/207/2076815-cima.jpg", "Seg, Qui"),
    s("cenoura", "fruta", "Cenouras", "3", "dwaa0ae3ae/images/col/288/2885107-frente.jpg", "Seg (bolonhesa), Ter"),
    s("cebola", "fruta", "Cebolas", "2", "dwc8216219/images/col/506/5063153-cima.jpg", "Seg, Dom"),
    s("cebolaroxa", "fruta", "Cebola roxa", "1", "dw70779a2c/images/col/539/5394157-frente.jpg", "Qua"),
    s("alho", "fruta", "Alho", "1 cabeça", "dwb37622e5/images/col/510/5104239-cima-granel.jpg", "Vários dias"),
    s("brocolos", "fruta", "Brócolos", "1 (100 g)", "dw269c09d5/images/col/207/2076764-frente.jpg", "Seg"),
    s("espargos", "fruta", "Espargos verdes", "1 molho (5)", "dw8404d062/images/col/716/7162145-cima.jpg", "Ter"),
    s("cogumelos", "fruta", "Cogumelos laminados", "1 caixa (250 g)", "dw903544ca/images/col/692/6921739_frente.jpg", "Qui (+ Sex, se fizeres o molho)"),
    s("pimento", "fruta", "Pimento vermelho", "1", "dw8b7f8e2b/images/col/473/4736536-frente.jpg", "Sex"),
    s("aipo", "fruta", "Aipo", "1 talo", "dw08c459ae/images/col/581/5816322-frente.jpg", "Dom"),
    s("manjericao", "fruta", "Manjericão fresco", "1", "dw165bdacb/images/col/384/3842671-frente.jpg", "Sex"),
    s("coentros", "fruta", "Coentros frescos", "1", "dw9e0894bb/images/col/669/6690953-frente.jpg", "Qua"),

    s("picada", "talho", "Carne picada de vaca", "200 g", "dwbf4513f2/images/col/844/8442972-frente.jpg", "Seg"),
    s("salmao", "talho", "Posta de salmão", "1 (125 g)", "dw84bddfed/images/col/440/4405983-amb-tabua.jpg", "Ter"),
    s("vazia", "talho", "Bife de vazia de novilho", "270 g", "dw916e310f/images/col/741/7411347-topshot.jpg", "Qua"),
    s("frango", "talho", "Peito de frango", "~750 g (3 peitos)", "dwfcfa7bdd/images/col/706/7069674-frente.jpg", "Qua, Qui, Sáb"),
    s("porco", "talho", "Bifes de porco", "130 g", "dwab677667/images/col/532/5328935-frente.jpg", "Sex"),

    s("ovos", "lacticinios", "Ovos", "2 dúzias", "dwbe0bfe23/images/col/781/7812059-frente.jpg", "Todos os dias"),
    s("iognat", "lacticinios", "Iogurtes naturais", "5", "dw5b6fd047/images/col/885/8856403-frente.jpg", "Seg, Ter, Qua, Qui"),
    s("ioggrego", "lacticinios", "Iogurte grego natural", "1 pack de 4", "dwb171b9ca/images/col/896/8966544-frente.png", "Sáb, Dom"),
    s("leite", "lacticinios", "Leite", "1 L", "dwead35874/images/col/850/8504295-cima.jpg", "Ter, Qui"),
    s("leitesl", "lacticinios", "Leite sem lactose", "1 L", "dwa0036409/images/col/869/8696671-frente.jpg", "Qua, Qui"),
    s("manteiga", "lacticinios", "Manteiga", "1", "dwfca7be42/images/col/869/8696605-frente.jpg", "Vários dias"),
    s("natas", "lacticinios", "Natas para culinária", "3 pacotes (200 ml)", "dw0feadd40/images/col/689/6896860-hero.jpg", "Qua, Qui, Sex"),
    s("parmesao", "lacticinios", "Queijo parmesão ralado", "2 saquetas", "dwa5e7f6e5/images/col/501/5013557-frente.png", "Seg, Qua, Qui"),
    s("cheddar", "lacticinios", "Queijo cheddar fatiado", "1", "dw1de57c70/images/col/745/7455034-frente.jpg", "Seg, Ter"),
    s("fiambre", "lacticinios", "Fiambre fatiado", "1–2", "dwbeef0f6e/images/col/755/7558910-hero.jpg", "Seg, Qua, Dom"),
    s("flamengo", "lacticinios", "Queijo flamengo fatiado", "1", "dw079ac8f1/images/col/618/6184775-frente-embalagem-acessorio.jpg", "Qua, Sáb"),
    s("mozzarala", "lacticinios", "Mozzarella ralada", "1 saco", "dwb2b0dd66/images/col/748/7484560-frente.jpg", "Qua"),
    s("minimozz", "lacticinios", "Mini mozzarellas", "1 (80 g)", "dw2b904580/images/col/408/4086619-frente.jpg", "Sáb"),
    s("burrata", "lacticinios", "Burrata", "1", "dwaa23a439/images/col/811/8113882-cima.jpg", "Sex"),
    s("philadelphia", "lacticinios", "Queijo creme (tipo Philadelphia)", "1", "dwcae6d85e/images/col/640/6409881-hero.jpg", "Sex"),
    s("fresquinho", "lacticinios", "Fresquinho (para o dip)", "1", null, "Ter", { emoji: "🧀" }),
    s("condensado", "lacticinios", "Leite condensado", "1", "dwc0dfaba4/images/col/200/2004882-frente.jpg", "Qua, Qui"),

    s("wraps", "padaria", "Wraps / tortilhas grandes", "1 pack", "dwd69d0de6/images/col/773/7730894-frente.jpg", "Seg, Ter, Qua"),
    s("paoforma", "padaria", "Pão de forma", "1", "dwbc22d29a/images/col/715/7157938-frente.jpg", "Seg, Ter, Dom"),
    s("brioche", "padaria", "Pão brioche", "1", "dw4366e819/images/col/744/7445475-frente.jpg", "Qua"),
    s("carcaca", "padaria", "Carcaça / pão rústico grande", "1", "dw32cdebf5/images/col/737/7371774-cima-acessorio.jpg", "Sáb"),
    s("sourdough", "padaria", "Pão bom (sourdough)", "1", "dw92424cc8/images/col/737/7371764-cima-acessorio.png", "Dom"),

    s("esparguete", "mercearia", "Esparguete", "80 g", "dwe63f6fe3/images/col/525/5254224-frente.jpg", "Seg"),
    s("fettuccine", "mercearia", "Fettuccine", "200 g", "dw1d74ec7e/images/col/200/2001144-frente.jpg", "Qua"),
    s("fusilli", "mercearia", "Fusilli", "400 g", "dwe70e8c19/images/col/525/5253942-frente.jpg", "Qui"),
    s("rigatoni", "mercearia", "Massa curta (rigatoni ou conchas)", "120 g", "dwf8fcec07/images/col/892/8926359-frente.jpg", "Sex"),
    s("arroz", "mercearia", "Arroz", "1 pacote", "dwec347f89/images/col/692/6927230-frente.jpg", "Seg, Ter, Sex"),
    s("triturado", "mercearia", "Tomate triturado", "1", "dw94975cdc/images/col/541/5411515-cima.jpg", "Seg"),
    s("concentrado", "mercearia", "Concentrado de tomate", "1", "dwca4b1891/images/col/890/8906435-frente.jpg", "Seg, Qua, Sex"),
    s("azeitonas", "mercearia", "Azeitonas pretas", "1 frasco", "dw5e772bba/images/col/757/7571617-frente.jpg", "Qui, Sáb"),
    s("aveia", "mercearia", "Flocos de aveia", "1", "dwda51c169/images/col/223/2232429-frente.jpg", "Ter, Qui"),
    s("granola", "mercearia", "Granola de chocolate", "1", "dwdd236fe8/images/col/438/4386622-frente.jpg", "Qui, Sáb, Dom"),
    s("insuflado", "mercearia", "Arroz tufado de chocolate", "1", "dwc0939693/images/col/785/7854021-frente.jpg", "Dom"),
    s("chia", "mercearia", "Sementes de chia (pudim)", "1", "dwa28dd804/images/col/811/8117186-topshot.jpg", "Qua"),
    s("pb", "mercearia", "Manteiga de amendoim", "1 frasco", "dw25460cde/images/col/816/8167238-frente.png", "Quase todos os dias"),
    s("nutella", "mercearia", "Nutella", "1", "dwd1579246/images/col/572/5725857-frente.jpg", "Qua, Sex"),
    s("pepitas", "mercearia", "Pepitas de chocolate", "1", "dwc181ff86/images/col/864/8642870-frente.jpg", "Ter, Sex"),
    s("chocnegro", "mercearia", "Chocolate negro", "1 tablete", "dw83437ff1/images/col/437/4372267-frente.jpg", "Sáb, Dom"),
    s("frutossecos", "mercearia", "Mix de frutos secos", "1", "dwf92698d0/images/col/811/8118057-frente.png", "Seg"),
    s("castanhas", "mercearia", "Castanhas", "1 saco", "dwf66c54bc/images/col/765/7656239-frente.jpg", "Dom"),
    s("biscoff", "mercearia", "Bolachas Lotus Biscoff", "1", "dw2bd88be4/images/col/469/4693658-frente.jpg", "Qui, Sáb"),
    s("atum", "mercearia", "Atum em lata", "1–2", "dw98fc5d3f/images/col/535/5357646-frente.jpg", "Dom"),
    s("maionese", "mercearia", "Maionese", "1", "dw1a2e7b66/images/col/514/5141248-frente.png", "Ter, Dom"),
    s("starbucks", "mercearia", "Bebida Starbucks", "1", "dw2c6d8cf9/images/col/792/7923885-frente.jpg", "Seg"),
    s("bolo", "mercearia", "Ingredientes do bolo de cenoura com chocolate", "Ver a tua receita", null, "Dom (fazer) → Seg", { emoji: "🎂" }),

    s("crispy", "congelados", "Frango crispy (panado)", "2 pedaços", "dw80e690ca/images/col/764/7646271-frente.jpg", "Ter"),
    s("vermelhos", "congelados", "Frutos vermelhos congelados", "1 saco", "dw3b249bb7/images/col/850/8500254-frente.jpg", "Qui"),
    s("tropical", "congelados", "Fruta tropical (ananás, papaia, manga)", "150 g", null, "Qua", { emoji: "🥭" }),
    s("brownies", "congelados", "Yummy Brownies Continente", "1 caixa", "dwceb0eddd/images/col/864/8647224-frente.jpg", "Sex"),

    s("azeite", "despensa", "Azeite", "", null, "", { emoji: "🫒", pantry: true }),
    s("salpimenta", "despensa", "Sal e pimenta preta", "", null, "", { emoji: "🧂", pantry: true }),
    s("especiarias", "despensa", "Paprika, cominhos, alho e cebola em pó", "", null, "", { emoji: "🌶️", pantry: true }),
    s("ervas", "despensa", "Orégãos, louro e canela", "", null, "", { emoji: "🌿", pantry: true }),
    s("chili", "despensa", "Chili flakes, massa de alho e de pimentão", "", null, "", { emoji: "🔥", pantry: true }),
    s("mel", "despensa", "Mel", "", "dwce04dd15/images/col/254/2540204-frente.jpg", "", { pantry: true }),
    s("whey", "despensa", "Whey", "", "dw9700a747/images/col/850/8506603-frente.jpg", "", { pantry: true }),
    s("sriracha", "despensa", "Sriracha", "", null, "", { emoji: "🌶️", pantry: true }),
    s("coco", "despensa", "Coco ralado", "", null, "", { emoji: "🥥", pantry: true }),
    s("vinho", "despensa", "Vinho branco (bolonhesa)", "", null, "", { emoji: "🍷", pantry: true }),
  ];

  return { SLOTS, ORDER, DAYS, SNACKS, SECTIONS, SHOP };
})();
