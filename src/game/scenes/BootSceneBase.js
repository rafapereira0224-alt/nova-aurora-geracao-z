import Phaser from "phaser";

import Player from "../entities/Player";
import ProgressionSystem from "../systems/ProgressionSystem";
import RPGInterface from "../systems/RPGInterface";
import CityVisuals from "../systems/CityVisuals";
import WorldLifeSystem from "../systems/WorldLifeSystem";
import HudHoverSystem from "../systems/HudHoverSystem";
import ExpansionWorld from "../systems/ExpansionWorld";
import WorldMapSystem from "../systems/WorldMapSystem";
import InteriorVisuals from "../systems/InteriorVisuals";
import CharacterCreator from "../systems/CharacterCreator";
import MobileControls from "../systems/MobileControls";
import ResponsiveDialogue from "../systems/ResponsiveDialogue";
import ResponsiveHUD from "../systems/ResponsiveHUD";
import ResponsiveMenus from "../systems/ResponsiveMenus";
import ResponsiveInteriors from "../systems/ResponsiveInteriors";

// ==========================================
// NOVA AURORA — GERAÇÃO Z: NOVOS CAMINHOS
// VERSÃO NARRATIVA 3.0
// ==========================================
//
// UMA HISTÓRIA SOBRE:
// - JUVENTUDE E INCERTEZAS
// - PRIMEIRO EMPREGO
// - EDUCAÇÃO E AUTOCONHECIMENTO
// - TECNOLOGIA E EMPREENDEDORISMO
// - COMUNIDADE E COLABORAÇÃO
// - ESCOLHAS E CONSTRUÇÃO DO FUTURO
//
// ==========================================

const HUD_STORAGE_KEY = "geracao-z-hud-visible-v1";

// ==========================================
// PALETA VISUAL
// ==========================================

const C = {
  navy: 0x0d2533,
  panel: 0x142f40,
  card: 0x173b4b,
  hover: 0x285a67,
  border: 0x527f80,
  mint: 0x79d6b1,
  gold: 0xffe1a3,
  white: 0xf4faf8,
  shadow: 0x07141e,
};

// ==========================================
// ÍCONES PIXEL ART DO HUD
// ==========================================

const PIXEL_ICONS = {
  move: [
    "0000000110000000",
    "0000001111000000",
    "0000011221100000",
    "0000111221110000",
    "0000000110000000",
    "0111000110001110",
    "1111100110011111",
    "1121111331112111",
    "1121111331112111",
    "1111100110011111",
    "0111000110001110",
    "0000000110000000",
    "0000111221110000",
    "0000011221100000",
    "0000001111000000",
    "0000000110000000",
  ],

  interact: [
    "0001111111111000",
    "0011111111111100",
    "0113333333333110",
    "1133333333333311",
    "1133223333223311",
    "1133223333223311",
    "1133333333333311",
    "1133332223333311",
    "1133333333333311",
    "0113333333333110",
    "0011111111111100",
    "0000111111100000",
    "0000111000000000",
    "0000000000000000",
    "0000000000000000",
    "0000000000000000",
  ],

  person: [
    "0000001111000000",
    "0000011111100000",
    "0000112222110000",
    "0000122222210000",
    "0000123223210000",
    "0000122222210000",
    "0000112222110000",
    "0000011111100000",
    "0000001111000000",
    "0000111111110000",
    "0001111111111000",
    "0011111111111100",
    "0111111111111110",
    "0111111111111110",
    "0111111111111110",
    "0000000000000000",
  ],

  missions: [
    "0000011111100000",
    "0000012222100000",
    "0011112222111100",
    "0111111111111110",
    "0113333333333310",
    "0113113333333310",
    "0113113311113310",
    "0113333333333310",
    "0113333333333310",
    "0113113333333310",
    "0113113311113310",
    "0113333333333310",
    "0113333333333310",
    "0111111111111110",
    "0011111111111100",
    "0000000000000000",
  ],

  map: [
    "0000000000000000",
    "0111100111100110",
    "1111111111111111",
    "1133311111333111",
    "1133311111333111",
    "1133311111333111",
    "1133311111333111",
    "1123311111333111",
    "1112211111333111",
    "1111221111333111",
    "1133112111333111",
    "1133312211333111",
    "1133311211333111",
    "1111111111111111",
    "0111100111100110",
    "0000000000000000",
  ],

  hud: [
    "0000000000000000",
    "0000000000000000",
    "0000011111100000",
    "0001111111111000",
    "0011111111111100",
    "0111133333311110",
    "1111333223331111",
    "1111332222331111",
    "1111332222331111",
    "1111333223331111",
    "0111133333311110",
    "0011111111111100",
    "0001111111111000",
    "0000011111100000",
    "0000000000000000",
    "0000000000000000",
  ],
};

// ==========================================
// CAPÍTULOS DA HISTÓRIA
// ==========================================

const CHAPTERS = {
  1: {
    title: "O PESO DAS ESCOLHAS",
    subtitle: "TODO CAMINHO COMEÇA COM UM PASSO",
    start: 0,
    end: 6,
  },

  2: {
    title: "DESCOBRINDO QUEM SOU",
    subtitle: "EXISTEM MUITOS CAMINHOS POSSÍVEIS",
    start: 7,
    end: 11,
  },

  3: {
    title: "O FUTURO QUE CONSTRUÍMOS",
    subtitle: "O CONHECIMENTO GANHA SENTIDO QUANDO É COMPARTILHADO",
    start: 12,
    end: 17,
  },
};

// ==========================================
// MISSÕES DA CAMPANHA
// ==========================================
//
// Cada índice corresponde ao progresso salvo.
// Não modificar os números durante o jogo.
//
// ==========================================

const MISSIONS = [
  // CAPÍTULO 1
  "Converse com Lucas perto da avenida.",
  "Entre no Centro de Oportunidades.",
  "Converse com a atendente sobre seu currículo.",
  "Visite o Polo Tecnológico.",
  "Utilize o computador do Polo Tecnológico.",
  "Volte ao Centro para sua primeira entrevista.",
  "Encontre Marina e descubra seus próximos passos.",

  // CAPÍTULO 2
  "Visite a Universidade Aurora.",
  "Converse com a orientadora da universidade.",
  "Conheça o ambiente profissional da TechNova.",
  "Converse com o recrutador da TechNova.",
  "Visite o Hub de Startups e conheça um novo desafio.",

  // CAPÍTULO 3
  "Converse com a equipe do Centro Comunitário.",
  "Aprenda a planejar na Indústria Aurora.",
  "Conheça a organização do Centro Logístico.",
  "Retorne ao Hub e apresente sua proposta.",
  "Decida como deseja construir o futuro de Nova Aurora.",

  // CONCLUSÃO
  "História concluída! Sua próxima jornada começa agora.",
];

// ==========================================
// PRÓLOGO
// ==========================================

const PROLOGUE = [
  "NOVA AURORA, BRASIL — 2025.",

  "O último ano da escola estava chegando ao fim. Para muitos estudantes, aquele deveria ser um momento de comemoração. Mas, para um jovem de 18 anos, as perguntas pareciam não ter fim.",

  "O que fazer depois da escola? Trabalhar? Fazer faculdade? Aprender uma profissão? E se a escolha não der certo?",

  "Durante o jantar da noite anterior, sua família conversou sobre o futuro. Ninguém exigiu que ele tivesse todas as respostas, mas ele sentiu o peso de precisar encontrá-las.",

  "Naquela manhã, olhando pela janela de casa, o jovem percebeu que estava esperando uma certeza que talvez nunca chegasse.",

  "Seu celular vibrou. Era uma mensagem de Lucas, um amigo que conhecia desde os tempos de escola.",

  "LUCAS: 'Bom dia! Soube de um lugar que ajuda a galera a encontrar cursos e oportunidades. Me encontra perto da avenida. Acho que vale conhecer!'",

  "Talvez o futuro não começasse com uma grande decisão. Talvez começasse simplesmente saindo de casa.",

  "CAPÍTULO 1 — O PESO DAS ESCOLHAS.",
];

// ==========================================
// CENAS NARRATIVAS ENTRE CAPÍTULOS
// ==========================================

const STORY_SCENES = {
  chapter1End: [
    "A entrevista terminou. O jovem saiu do Centro de Oportunidades com a sensação de ter enfrentado algo importante.",

    "Ele não sabia se conseguiria uma vaga. Algumas respostas poderiam ter sido melhores, outras vieram com naturalidade.",

    "Mas uma coisa havia mudado: o medo do primeiro passo já não parecia tão grande.",

    "No caminho, lembrou de algo que Lucas havia dito: 'Você não precisa conhecer a estrada inteira para começar a caminhar.'",

    "Seu celular recebeu uma mensagem de Marina, uma orientadora de carreiras que participava de projetos na Universidade Aurora.",

    "MARINA: 'Lucas me contou sobre você. Gostaria de conversar? Há caminhos que talvez você ainda não tenha considerado.'",

    "CAPÍTULO 1 CONCLUÍDO — O PESO DAS ESCOLHAS.",
  ],

  chapter2Start: [
    "CAPÍTULO 2 — DESCOBRINDO QUEM SOU.",

    "A primeira entrevista mostrou que conseguir trabalho envolvia mais do que responder perguntas.",

    "Mas ainda restava uma dúvida: como escolher uma profissão sem conhecer todas as possibilidades?",

    "Marina propôs um novo caminho: visitar lugares onde pessoas estudavam, criavam projetos e trabalhavam todos os dias.",

    "Pela primeira vez, o jovem começou a pensar não apenas no emprego que poderia conseguir, mas na pessoa que desejava se tornar.",
  ],

  chapter2End: [
    "Ao deixar a TechNova, o jovem percebeu que o mundo profissional era maior do que imaginava.",

    "Na universidade, conheceu o valor do conhecimento. Na empresa, descobriu a importância da colaboração.",

    "Mesmo assim, uma pergunta persistia: 'Será que eu conseguiria fazer algo útil com tudo isso?'",

    "Pouco depois, chegou uma nova mensagem de Marina.",

    "MARINA: 'Existe um projeto acontecendo no Hub de Startups. Estamos procurando alguém disposto a aprender e ajudar a cidade. Acho que você deveria conhecer.'",

    "CAPÍTULO 2 CONCLUÍDO — DESCOBRINDO QUEM SOU.",
  ],

  chapter3Start: [
    "CAPÍTULO 3 — O FUTURO QUE CONSTRUÍMOS.",

    "Nas últimas semanas, o jovem havia descoberto oportunidades que nem imaginava existir.",

    "Mas conhecer caminhos não era o mesmo que construir um.",

    "O Hub de Startups reunia pessoas interessadas em resolver problemas reais. Dessa vez, o desafio não seria apenas aprender sobre uma profissão.",

    "Seria descobrir como o conhecimento poderia mudar a vida de outras pessoas.",
  ],

  beforeFinalDecision: [
    "O jovem voltou ao Hub carregando algo que não possuía quando chegou a Nova Aurora: experiência.",

    "Havia conversado com moradores, conhecido profissões, compreendido dificuldades e aprendido a organizar ideias.",

    "Sua proposta não era perfeita. Ainda precisava de testes, melhorias e pessoas dispostas a colaborar.",

    "Mas agora existia um começo concreto.",

    "Marina sorriu ao ouvir a apresentação. 'Você percebeu? No início, queria que alguém lhe dissesse qual caminho seguir. Agora está construindo um caminho próprio.'",

    "Chegou a hora de decidir como o projeto poderá seguir em frente.",
  ],
};

// ==========================================
// DIÁLOGOS DOS PERSONAGENS
// ==========================================

const NPC_DIALOGUES = {
  mentor: [
    "Eu sou Marina, orientadora de carreiras. Lucas me contou que você está tentando descobrir seus próximos passos.",

    "Muitos jovens acham que precisam escolher uma profissão para sempre. Mas a vida muda, as oportunidades mudam e nós também mudamos.",

    "Conhecer diferentes áreas pode ajudar você a descobrir o que gosta, o que faz bem e o que deseja aprender.",

    "Não escolha uma carreira apenas para impressionar alguém. Procure entender o que faz sentido para você.",
  ],

  student: [
    "Oi! Meu nome é Gabriel. Também estou estudando e pensando no que fazer depois da escola.",

    "No começo eu me comparava muito com os outros. Parecia que todo mundo já tinha um plano, menos eu.",

    "Depois comecei a desenvolver pequenos projetos. Alguns deram errado, outros deram certo, mas todos me ensinaram alguma coisa.",

    "Descobri que aprender é mais importante do que parecer saber tudo.",
  ],

  developer: [
    "Meu nome é Sofia. Trabalho com desenvolvimento de software na região.",

    "Quando comecei, pensava que precisava conhecer todas as linguagens de programação para conseguir uma oportunidade.",

    "Na prática, aprendi que ouvir pessoas, resolver problemas e trabalhar em equipe também são partes essenciais do trabalho.",

    "A tecnologia só faz sentido quando melhora alguma coisa na vida de alguém.",
  ],

  entrepreneur: [
    "Eu sou Davi. Comecei a empreender porque queria transformar minhas ideias em algo real.",

    "Minha primeira tentativa não funcionou como imaginei. Eu havia criado uma solução sem conversar com quem deveria utilizá-la.",

    "Depois aprendi a ouvir os clientes, calcular custos e testar projetos pequenos antes de investir mais.",

    "Uma ideia pode ser o começo, mas é o trabalho constante que a transforma em realidade.",
  ],

  neighbor: [
    "Meu nome é Clara. Ajudo a organizar atividades no Centro Comunitário.",

    "Tem muita gente talentosa nesta cidade, mas nem sempre as pessoas conseguem encontrar os cursos e as oportunidades de que precisam.",

    "Às vezes, uma informação que parece simples para você pode mudar o dia de alguém.",

    "Talvez a cidade precise de mais gente disposta a ouvir e colaborar.",
  ],

  worker: [
    "Sou André, da Indústria Aurora. Trabalho com máquinas, organização e segurança.",

    "Na indústria, cada pessoa depende do trabalho das outras. Um pequeno erro pode afetar toda a produção.",

    "Por isso, planejamos, verificamos e aprendemos a corrigir problemas.",

    "Se quiser construir alguma coisa importante, comece entendendo quais etapas serão necessárias.",
  ],
};

// ==========================================
// DIÁLOGOS DOS ESTABELECIMENTOS
// ==========================================

const BUILDING_DIALOGUES = {
  home: [
    "Seu computador ainda está sobre a mesa, cercado de anotações e ideias que você começou e nunca terminou.",

    "Talvez seja hora de descobrir qual dessas ideias merece uma oportunidade.",
  ],

  market: [
    "O Mercado Aurora atende moradores de diferentes bairros da cidade.",

    "Aqui, profissionais trabalham com atendimento, compras, vendas, estoque e administração.",

    "Até tarefas que parecem simples exigem organização e responsabilidade.",
  ],

  cafe: [
    "No Café do Bairro, estudantes e trabalhadores se encontram para descansar e conversar.",

    "Nem todas as descobertas acontecem em salas de aula ou escritórios.",

    "Às vezes, uma conversa muda completamente a maneira como enxergamos o futuro.",
  ],

  university: [
    "A Universidade Aurora reúne estudantes, professores e pesquisadores de diversas áreas.",

    "A formação acadêmica pode abrir novas possibilidades, mas aprender também exige curiosidade, dedicação e experiência prática.",
  ],

  library: [
    "A Biblioteca Municipal guarda histórias, pesquisas e conhecimentos de muitas gerações.",

    "Um livro pode apresentar uma ideia nova. Uma pesquisa pode ajudar a resolver um problema.",

    "O conhecimento cresce quando é compartilhado.",
  ],

  company: [
    "A TechNova desenvolve soluções digitais para empresas e organizações.",

    "Aqui, diferentes profissionais colaboram para transformar necessidades em produtos reais.",

    "Cada projeto começa com perguntas. Depois vêm as ideias, os testes e as melhorias.",
  ],

  startup: [
    "O Hub de Startups reúne pessoas que desejam transformar ideias em soluções.",

    "Projetos nascem de problemas reais e crescem com pesquisa, planejamento e colaboração.",

    "Uma ideia pequena também pode causar um impacto importante.",
  ],

  community: [
    "O Centro Comunitário oferece cursos, atividades culturais e projetos para os moradores.",

    "Nem todas as pessoas possuem as mesmas oportunidades. Por isso, iniciativas coletivas podem fazer diferença.",
  ],

  factory: [
    "A Indústria Aurora transforma matérias-primas em produtos por meio de processos organizados.",

    "Planejamento, segurança e controle de qualidade fazem parte do trabalho diário.",
  ],

  logistics: [
    "O Centro Logístico coordena recursos, transportes, estoques e prazos.",

    "Uma solução precisa funcionar na prática, não apenas parecer boa no planejamento.",
  ],
};

// ==========================================
// FINAIS DA CAMPANHA
// ==========================================

const STORY_ENDINGS = {
  tecnologia: {
    title: "UM FUTURO CONECTADO",

    dialogue: [
      "Você decidiu desenvolver uma plataforma digital para conectar os moradores de Nova Aurora às oportunidades da cidade.",

      "Com ajuda de Gabriel e Sofia, começou criando uma versão simples, reunindo cursos, atividades e informações úteis.",

      "O primeiro teste revelou erros e dificuldades. Mas, desta vez, você não desistiu. Ouviu as pessoas e melhorou o projeto.",

      "A tecnologia deixou de ser apenas uma habilidade que você desejava dominar. Tornou-se uma ferramenta para ajudar alguém.",
    ],
  },

  comunidade: {
    title: "UM FUTURO COMPARTILHADO",

    dialogue: [
      "Você decidiu reunir moradores, estudantes e instituições para construir uma rede de oportunidades.",

      "Clara ajudou a organizar os encontros. Gabriel convidou colegas, e outras pessoas começaram a participar.",

      "O projeto cresceu porque ninguém precisou fazer tudo sozinho.",

      "Você descobriu que transformar a realidade não significa ser a pessoa mais importante, mas aprender a construir algo importante com os outros.",
    ],
  },

  empreendedorismo: {
    title: "UM FUTURO DE POSSIBILIDADES",

    dialogue: [
      "Você decidiu transformar a proposta em um projeto empreendedor, buscando uma maneira sustentável de manter a solução funcionando.",

      "Davi ajudou você a planejar custos, ouvir usuários e identificar prioridades.",

      "Nem tudo aconteceu como o esperado. Algumas ideias precisaram mudar, e outras foram abandonadas.",

      "Você aprendeu que empreender não é apenas ter coragem para começar, mas também responsabilidade para continuar.",
    ],
  },
};

// ==========================================
// CONCLUSÃO UNIVERSAL
// ==========================================

const FINAL_MESSAGE = [
  "Algum tempo depois, o jovem voltou à mesma janela de onde havia observado Nova Aurora naquela primeira manhã.",

  "A cidade continuava cheia de desafios. Ele ainda não sabia exatamente onde estaria dali a cinco ou dez anos.",

  "Mas agora compreendia algo importante: não precisava descobrir toda a vida antes de começar a vivê-la.",

  "O primeiro emprego, os estudos, os amigos, os erros e as escolhas eram partes de uma jornada que continuaria sendo construída.",

  "Seu celular vibrou. Era Lucas.",

  "LUCAS: 'E aí? Já descobriu o que vai ser quando crescer?'",

  "O jovem sorriu.",

  "Talvez ainda não soubesse responder aquela pergunta. Mas agora sabia que tinha coragem para continuar procurando.",

  "Porque o futuro não é um destino pronto esperando por nós.",

  "O FUTURO É CONSTRUÍDO A CADA ESCOLHA.",

  "FIM — NOVA AURORA: GERAÇÃO Z, NOVOS CAMINHOS.",
];

// ==========================================
// PARTE 1/8 ENCERRADA
// NA PRÓXIMA PARTE:
// CLASSE BOOTSCENE, INICIALIZAÇÃO,
// SALVAMENTO E ABERTURA NARRATIVA
// ==========================================

export default class BootScene extends Phaser.Scene {
  // ==========================================
  // CONSTRUTOR
  // ==========================================

  constructor() {
    super("BootScene");
  }

  // ==========================================
  // CARREGAMENTO DOS RECURSOS
  // ==========================================

  preload() {
    this.load.spritesheet("tileset", "/assets/tilesets/tilemap_packed.png", {
      frameWidth: 16,
      frameHeight: 16,
    });
  }

  // ==========================================
  // INICIALIZAÇÃO PRINCIPAL
  // ==========================================

  create() {
    // ========================================
    // 1. CONFIGURAÇÕES DO MUNDO
    // ========================================

    this.worldWidth = 3200;
    this.worldHeight = 2240;
    this.speed = 175;

    // ========================================
    // 2. CONTROLE DOS INTERIORES
    // ========================================

    this.interior = null;
    this.roomLayer = null;
    this.roomPlayer = null;

    // ========================================
    // 3. SISTEMA DE DIÁLOGOS
    // ========================================

    this.dialogueOpen = false;
    this.dialoguePages = [];
    this.dialoguePageIndex = 0;
    this.dialogueReveal = 0;
    this.dialogueTimer = 0;
    this.dialogueFullText = "";
    this.dialogueSpeaker = "";

    // ========================================
    // 4. CONTROLE NARRATIVO
    // ========================================

    this.storyChapter = 1;

    this.storyChoiceOpen = false;
    this.storyEndingOpen = false;
    this.endingClosing = false;
    this.storyEndingShown = false;

    this.storyChoiceLayer = null;
    this.storyEndingLayer = null;

    this.pendingFinalChoice = false;
    this.finalDialoguePending = false;

    this.finalChoice = null;
    this.choiceKeyboardHandler = null;

    // Identifica se uma cena narrativa
    // precisa executar uma ação ao terminar.
    this.storySceneCallback = null;

    // Proteção contra abertura duplicada.
    this.storyTransitionActive = false;

    // ========================================
    // 5. CONFIGURAÇÕES DO HUD
    // ========================================

    this.panelsVisible = this.loadHudPreference();

    this.hudPanels = [];
    this.hudTransition = false;

    this.footerCards = [];
    this.hoverEffects = [];

    this.lastXpWidth = undefined;

    // ========================================
    // 6. MISSÕES DA CAMPANHA
    // ========================================

    this.mission = 0;
    this.missionDescriptions = MISSIONS;

    // ========================================
    // 7. COLISÕES E INTERAÇÕES
    // ========================================

    this.obstacles = [];
    this.worldInteractions = [];
    this.roomInteractions = [];

    // ========================================
    // 8. CONSTRUÇÕES DA CIDADE ORIGINAL
    // ========================================

    this.buildings = [
      {
        id: "home",
        name: "SUA CASA",
        x: 170,
        y: 175,
        w: 240,
        h: 200,
        wall: 0xffdfb5,
        roof: 0xb95b51,
      },
      {
        id: "jobs",
        name: "CENTRO DE OPORTUNIDADES",
        x: 1030,
        y: 205,
        w: 270,
        h: 220,
        wall: 0xc9e2ec,
        roof: 0x457f99,
      },
      {
        id: "market",
        name: "MERCADO AURORA",
        x: 175,
        y: 690,
        w: 245,
        h: 200,
        wall: 0xf4d49c,
        roof: 0xc18b48,
      },
      {
        id: "tech",
        name: "POLO TECNOLÓGICO",
        x: 1030,
        y: 710,
        w: 255,
        h: 205,
        wall: 0xc8d9f2,
        roof: 0x596bb0,
      },
      {
        id: "cafe",
        name: "CAFÉ DO BAIRRO",
        x: 1360,
        y: 185,
        w: 180,
        h: 185,
        wall: 0xf5cba9,
        roof: 0x9b604d,
      },
    ];

    // ========================================
    // 9. CONSTRUÇÃO DO MUNDO
    // ========================================

    this.worldLayer = this.add.container(0, 0);

    // Expansão da cidade.
    this.expansion = new ExpansionWorld(this);

    this.expansion.drawTerrain();

    // Corrige a conexão entre avenidas.
    this.drawRoadConnections();

    // Elementos visuais.
    this.cityVisuals = new CityVisuals(this);
    this.cityVisuals.render();

    // Prédios e habitantes.
    this.registerBuildings();
    this.drawNPCs();

    // Construções e NPCs da expansão.
    this.expansion.drawPlaces();

    // ========================================
    // 10. PERSONAGEM PRINCIPAL
    // ========================================

    this.worldPlayer = new Player(this, 800, 775);

    this.worldLayer.add(this.worldPlayer);

    this.player = this.worldPlayer;

    // ========================================
    // 11. CONTROLES E INTERFACE
    // ========================================

    this.setupControls();
    this.createHUD();

    // Ajusta a caixa de diálogo à resolução.
    ResponsiveDialogue.attach(this);

    this.hudHover = new HudHoverSystem(this);
    this.registerAllHovers();

    // HUD adaptada à tela inteira
    ResponsiveHUD.attach(this);

    // ========================================
    // 12. SISTEMA DE PROGRESSÃO
    // ========================================

    this.progression = new ProgressionSystem(this);

    // Evita sobreposição com o HUD próprio.
    if (this.progression.panel) {
      this.progression.panel.setVisible(false);
    }

    this.rpgUI = new RPGInterface(this);

    this.interiorVisuals = new InteriorVisuals(this);

    // ========================================
    // 13. RECUPERAÇÃO DO SALVAMENTO
    // ========================================

    const savedMission = Number(this.progression.data.mission ?? 0);

    this.mission = Phaser.Math.Clamp(
      Number.isFinite(savedMission) ? savedMission : 0,
      0,
      MISSIONS.length - 1,
    );

    // Identifica o capítulo salvo.
    this.storyChapter = this.getStoryChapter(this.mission);

    // Recupera a escolha final, se existir.
    this.finalChoice = this.progression.data.finalChoice || null;

    // Recupera a posição do jogador.
    const savedPosition = this.progression.data.position;

    if (
      savedPosition &&
      Number.isFinite(savedPosition.x) &&
      Number.isFinite(savedPosition.y) &&
      this.canMoveWorld(savedPosition.x, savedPosition.y)
    ) {
      this.worldPlayer.setPosition(savedPosition.x, savedPosition.y);
    }

    // ========================================
    // 14. CÂMERA PRINCIPAL
    // ========================================

    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);

    this.cameras.main.startFollow(this.worldPlayer, true, 0.12, 0.12);

    this.cameras.main.setRoundPixels(true);

    // ========================================
    // 15. CICLO DE DIA E NOITE
    // ========================================

    this.worldLife = new WorldLifeSystem(this);

    [
      this.worldLife.clockBackground,
      this.worldLife.clockTitle,
      this.worldLife.clockText,
      this.worldLife.periodText,
    ].forEach((object) => {
      if (object) {
        object.setVisible(false);
      }
    });

    // ========================================
    // 16. MAPA DA CIDADE
    // ========================================

    this.worldMap = new WorldMapSystem(this);
    ResponsiveMenus.attach(this);

    // ========================================
    // 17. FINALIZAÇÃO DA INTERFACE
    // ========================================

    this.updateMissionHUD();

    this.applyHudVisibility(false);

    this.refreshHUD();

    // ========================================
    // 18. ABERTURA DA HISTÓRIA
    // ========================================

    // ========================================
    // CRIADOR DE PERSONAGENS
    // ========================================

    this.characterCreator = new CharacterCreator(this, (appearance) => {
      // Aplica o visual ao protagonista no mundo.
      this.worldPlayer.setAppearance(appearance, false);

      // Aplica também ao personagem do interior,
      // caso exista.
      if (this.roomPlayer) {
        this.roomPlayer.setAppearance(appearance, false);
      }

      // Inicia a história após a personalização.
      this.startStoryIntroduction();
    });

    // Novo jogo: personalização antes do prólogo.

    // ========================================
    // CRIADOR DE PERSONAGENS — ABERTURA
    // ========================================

    if (this.mission === 0) {
      // Novo jogo: permite criar o protagonista.
      this.characterCreator.open();
    } else {
      // Jogo salvo: continua normalmente.
      this.startStoryIntroduction();
    }
  }

  // ==========================================
  // IDENTIFICAR O CAPÍTULO ATUAL
  // ==========================================

  getStoryChapter(mission = this.mission) {
    if (mission >= CHAPTERS[3].start) {
      return 3;
    }

    if (mission >= CHAPTERS[2].start) {
      return 2;
    }

    return 1;
  }

  // ==========================================
  // DADOS DO CAPÍTULO ATUAL
  // ==========================================

  getCurrentChapter() {
    const chapterNumber = this.getStoryChapter();

    return {
      number: chapterNumber,
      ...CHAPTERS[chapterNumber],
    };
  }

  // ==========================================
  // ABERTURA NARRATIVA DO JOGO
  // ==========================================

  startStoryIntroduction() {
    // ========================================
    // PRIMEIRA VEZ
    // ========================================

    if (this.mission === 0) {
      this.showDialogue("NARRADOR • PRÓLOGO", PROLOGUE);

      return;
    }

    // ========================================
    // CAMPANHA JÁ CONCLUÍDA
    // ========================================

    if (this.mission >= 17) {
      this.showDialogue("NARRADOR", [
        "Bem-vindo novamente a Nova Aurora.",

        "Sua história principal foi concluída, mas a cidade continua cheia de pessoas, lugares e possibilidades.",

        "O futuro não terminou com sua última escolha. Ele continua sendo construído todos os dias.",

        "Explore livremente e revisite os lugares que fizeram parte da sua jornada.",
      ]);

      return;
    }

    // ========================================
    // CONTINUAÇÃO DE UM SALVAMENTO
    // ========================================

    const chapter = this.getCurrentChapter();

    this.showDialogue("NARRADOR • SUA JORNADA", [
      "Bem-vindo de volta a Nova Aurora!",

      `CAPÍTULO ${chapter.number} — ${chapter.title}.`,

      "Sua jornada continua de onde você parou. Cada experiência representa uma parte da história que está construindo.",

      `OBJETIVO ATUAL: ${
        MISSIONS[this.mission] || "Continue explorando Nova Aurora."
      }`,
    ]);
  }

  // ==========================================
  // EXIBIR UMA CENA NARRATIVA
  // ==========================================
  //
  // Usa o sistema de diálogo existente.
  //
  // As próximas partes conectarão a conclusão
  // dessas cenas às transições de capítulos.
  //
  // ==========================================

  playStoryScene(sceneId, onComplete = null) {
    const pages = STORY_SCENES[sceneId];

    if (!pages || !pages.length) {
      if (typeof onComplete === "function") {
        onComplete();
      }

      return;
    }

    if (this.storyTransitionActive) {
      return;
    }

    this.storyTransitionActive = true;

    this.storySceneCallback = onComplete;

    this.showDialogue("NARRADOR • NOVA AURORA", pages);
  }

  // ==========================================
  // CONCLUIR UMA CENA NARRATIVA
  // ==========================================

  finishStoryScene() {
    if (!this.storyTransitionActive) {
      return;
    }

    this.storyTransitionActive = false;

    const callback = this.storySceneCallback;

    this.storySceneCallback = null;

    if (typeof callback === "function") {
      callback();
    }
  }

  // ==========================================
  // IDENTIFICAR SE A HISTÓRIA TERMINOU
  // ==========================================

  isStoryCompleted() {
    return this.mission >= 17;
  }

  // ==========================================
  // VERIFICAR SE O JOGO ESTÁ EM UMA CENA FINAL
  // ==========================================

  isStoryInteractionBlocked() {
    return this.storyChoiceOpen || this.storyEndingOpen;
  }

  // ==========================================
  // PARTE 2/8 ENCERRADA
  //
  // PRÓXIMA PARTE:
  // - PAVIMENTAÇÃO
  // - ELEMENTOS DO MUNDO
  // - HUD E CONTROLES
  // - PERSONAGENS
  // ==========================================

  // ==========================================
  // NOVA AURORA — PARTE 3/8
  // MUNDO, CONTROLES E EXPLORAÇÃO
  // ==========================================

  // ==========================================
  // CONTINUIDADE DA PAVIMENTAÇÃO
  // ==========================================

  drawRoadConnections() {
    // Conecta as avenidas da cidade original
    // às ruas da expansão.

    const g = this.add.graphics();

    this.worldLayer.add(g);

    const asphalt = 0x4c5963;
    const yellow = 0xf1d48b;

    // Avenida leste.
    g.fillStyle(asphalt, 1);
    g.fillRect(1600, 480, 24, 128);

    // Avenida sul.
    g.fillRect(704, 1120, 192, 24);

    // Marcações das vias.
    g.fillStyle(yellow, 0.85);

    g.fillRect(1604, 543, 18, 5);
    g.fillRect(798, 1124, 5, 17);
  }

  // ==========================================
  // UTILITÁRIOS GRÁFICOS
  // ==========================================

  rect(g, x, y, w, h, color, alpha = 1) {
    g.fillStyle(color, alpha);

    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  uiText(x, y, value, size = 14, color = "#fff", extra = {}) {
    return this.add
      .text(x, y, value, {
        fontFamily: "Arial, sans-serif",
        fontSize: `${size}px`,
        fontStyle: "bold",
        color,
        resolution: 3,
        ...extra,
      })
      .setScrollFactor(0)
      .setDepth(115);
  }

  uiCenter(x, y, value, size = 14, color = "#fff", extra = {}) {
    return this.uiText(x, y, value, size, color, extra).setOrigin(0.5);
  }

  addWorldText(x, y, value, size = 13) {
    const label = this.add
      .text(x, y, value, {
        fontFamily: "Arial, sans-serif",
        fontSize: `${size}px`,
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#243a48",
        strokeThickness: 2,
        resolution: 2,
        align: "center",
      })
      .setOrigin(0.5);

    this.worldLayer.add(label);

    return label;
  }

  // ==========================================
  // OBSTÁCULOS
  // ==========================================

  addObstacle(x, y, w, h) {
    this.obstacles.push({
      x,
      y,
      w,
      h,
    });
  }

  // ==========================================
  // REGISTRO DAS CONSTRUÇÕES
  // ==========================================

  registerBuildings() {
    for (const building of this.buildings) {
      // Área de colisão.
      this.addObstacle(
        building.x - 12,
        building.y,
        building.w + 24,
        building.h,
      );

      // Porta de entrada.
      this.worldInteractions.push({
        x: building.x + building.w / 2,
        y: building.y + building.h + 20,
        radius: 58,
        type: "door",
        id: building.id,
      });
    }
  }

  // ==========================================
  // LOCALIZAR UMA CONSTRUÇÃO
  // ==========================================

  getBuilding(id) {
    return (
      this.buildings.find((building) => building.id === id) ||
      this.expansion.getBuilding(id)
    );
  }

  // ==========================================
  // PREFERÊNCIAS DO HUD
  // ==========================================

  loadHudPreference() {
    try {
      return localStorage.getItem(HUD_STORAGE_KEY) !== "hidden";
    } catch {
      return true;
    }
  }

  saveHudPreference() {
    try {
      localStorage.setItem(
        HUD_STORAGE_KEY,
        this.panelsVisible ? "visible" : "hidden",
      );
    } catch {
      // Não interrompe o jogo.
    }
  }

  // ==========================================
  // REGISTRAR PAINÉIS
  // ==========================================

  registerHudPanel(...objects) {
    for (const object of objects) {
      if (object) {
        this.hudPanels.push(object);
      }
    }
  }

  // ==========================================
  // ATUALIZAR BOTÃO DO HUD
  // ==========================================

  updateHudToggleButton() {
    if (!this.hudToggleBg || !this.hudToggleText) {
      return;
    }

    this.hudToggleBg.setFillStyle(this.panelsVisible ? 0x234b58 : 0x28674f);

    this.hudToggleText.setText(this.panelsVisible ? "H  −" : "H  +");
  }

  // ==========================================
  // MOSTRAR OU ESCONDER HUD
  // ==========================================

  applyHudVisibility(animate = true) {
    const visible = this.panelsVisible;

    for (const object of this.hudPanels) {
      this.tweens.killTweensOf(object);
    }

    // Evita deixar hovers acesos.
    for (const effect of this.hoverEffects) {
      if (!effect.hideWithHud) continue;

      this.tweens.killTweensOf(effect.object);

      effect.object.setAlpha(0);
      effect.object.setVisible(visible);
    }

    this.updateHudToggleButton();

    // Atualização instantânea.
    if (!animate) {
      for (const object of this.hudPanels) {
        object.setAlpha(visible ? 1 : 0);

        object.setVisible(visible);
      }

      if (this.footerContainer) {
        this.footerContainer.y = visible ? 0 : 25;
      }

      return;
    }

    // Animação dos painéis.
    for (const object of this.hudPanels) {
      if (object === this.footerContainer) {
        continue;
      }

      if (visible) {
        object.setVisible(true);
      }

      this.tweens.add({
        targets: object,
        alpha: visible ? 1 : 0,
        duration: 230,
        ease: "Sine.easeInOut",

        onComplete: () => {
          if (!this.panelsVisible) {
            object.setVisible(false);
          }
        },
      });
    }

    // Animação do rodapé.
    if (this.footerContainer) {
      if (visible) {
        this.footerContainer.setVisible(true);
      }

      this.tweens.add({
        targets: this.footerContainer,
        alpha: visible ? 1 : 0,
        y: visible ? 0 : 25,
        duration: 240,
        ease: "Sine.easeInOut",

        onComplete: () => {
          if (!this.panelsVisible) {
            this.footerContainer.setVisible(false);
          }
        },
      });
    }

    this.hudHover?.refresh();
  }

  // ==========================================
  // ALTERNAR O HUD
  // ==========================================

  toggleHudPanels() {
    if (this.hudTransition) return;

    if (this.isStoryInteractionBlocked()) {
      return;
    }

    this.panelsVisible = !this.panelsVisible;
    this.hudTransition = true;

    this.applyHudVisibility(true);

    this.saveHudPreference();

    this.time.delayedCall(260, () => {
      this.hudTransition = false;
    });
  }

  // ==========================================
  // TECLA H
  // ==========================================

  handleHudKeyDown(event) {
    if (event?.repeat) return;

    if (this.progression?.choiceOpen) {
      return;
    }

    if (this.worldMap?.visible) {
      return;
    }

    if (this.dialogueOpen) {
      return;
    }

    if (this.isStoryInteractionBlocked()) {
      return;
    }

    this.toggleHudPanels();
  }

  // ==========================================
  // CONTROLES DO JOGADOR
  // ==========================================

  setupControls() {
    // ======================================
    // CONTROLES DO COMPUTADOR
    // ======================================

    this.cursors = this.input.keyboard.createCursorKeys();

    this.keys = this.input.keyboard.addKeys({
      up: "W",
      down: "S",
      left: "A",
      right: "D",
      interact: "E",
      space: "SPACE",
      esc: "ESC",
      newMap: "N",
    });

    this.input.keyboard.addCapture(["H", "N"]);

    this.input.keyboard.on("keydown-H", this.handleHudKeyDown, this);

    // ======================================
    // CONTROLES TOUCHSCREEN
    // ======================================

    this.mobileControls = new MobileControls();

    // ======================================
    // LIMPEZA DOS CONTROLES
    // ======================================

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.off("keydown-H", this.handleHudKeyDown, this);

      this.mobileControls?.destroy();
      this.mobileControls = null;
    });
  }

  // ==========================================
  // CRIAÇÃO DE NPCS
  // ==========================================

  createNPC(x, y, name, shirt, hair, id) {
    const npc = this.add.container(x, y);

    const g = this.add.graphics();

    npc.add(g);

    // Sombra.
    g.fillStyle(0x000000, 0.2);
    g.fillEllipse(0, 2, 25, 8);

    // Pernas.
    this.rect(g, -9, -14, 8, 16, 0x343c5a);

    this.rect(g, 2, -14, 8, 16, 0x343c5a);

    // Corpo.
    this.rect(g, -12, -34, 24, 22, shirt);

    // Braços.
    this.rect(g, -15, -30, 5, 15, 0xd2a07d);

    this.rect(g, 10, -30, 5, 15, 0xd2a07d);

    // Cabeça.
    this.rect(g, -10, -50, 20, 19, 0xd2a07d);

    // Cabelo.
    this.rect(g, -11, -54, 22, 10, hair);

    // Olhos.
    this.rect(g, -6, -40, 3, 3, 0x262a34);

    this.rect(g, 4, -40, 3, 3, 0x262a34);

    this.worldLayer.add(npc);

    // Nome acima do NPC.
    this.addWorldText(x, y - 68, name, 12);

    // Área de interação.
    this.worldInteractions.push({
      x,
      y,
      radius: 74,
      type: "npc",
      id,
    });

    return npc;
  }

  // ==========================================
  // NPCS DA CIDADE ORIGINAL
  // ==========================================

  drawNPCs() {
    // Lucas: amigo do protagonista.
    // É quem inicia a jornada.
    this.createNPC(958, 670, "LUCAS", 0xe9a744, 0x513c32, "lucas");

    // Ana: recrutadora da cidade.
    this.createNPC(1165, 555, "ANA", 0x8469bf, 0x332b2b, "ana");
  }

  // ==========================================
  // ENTRADA NOS ESTABELECIMENTOS
  // ==========================================

  enterBuilding(id) {
    const building = this.getBuilding(id);

    if (!building || this.interior) {
      return;
    }

    if (this.isStoryInteractionBlocked()) {
      return;
    }

    this.interior = id;
    this.roomInteractions = [];

    // Oculta o exterior.
    this.worldLayer.setVisible(false);

    // Cria a camada do interior.
    this.roomLayer = this.add.container(0, 0);

    // Configura a câmera.
    this.cameras.main.stopFollow();

    this.cameras.main.setBounds(0, 0, 800, 600);

    this.cameras.main.setScroll(0, 0);

    // Desenha o interior.
    this.interiorVisuals.draw(building);

    // ========================================
    // PERSONAGEM DENTRO DO ESTABELECIMENTO
    // ========================================

    this.roomPlayer = new Player(this, 400, 485);

    this.roomLayer.add(this.roomPlayer);

    this.player = this.roomPlayer;

    // ========================================
    // RESPONSIVIDADE DOS INTERIORES
    // ========================================

    // Ajusta todo o cenário ao tamanho da tela.
    // Preserva as coordenadas de colisão
    // e os pontos de interação originais.

    ResponsiveInteriors.attach(this);

    this.locationText.setText(building.name);

    this.worldLife?.refreshLighting();

    // ========================================
    // CAPÍTULO 1
    // CENTRO DE OPORTUNIDADES
    // ========================================

    if (id === "jobs" && this.mission === 1) {
      this.setMission(2);

      this.showDialogue("NARRADOR • CENTRO DE OPORTUNIDADES", [
        "O protagonista entrou no Centro de Oportunidades. Havia cartazes sobre cursos, empregos e programas para jovens.",

        "Por alguns segundos, sentiu vontade de ir embora. O que poderia colocar em um currículo se nunca havia trabalhado?",

        "Então se lembrou da conversa com Lucas: ninguém nasce com experiência.",

        "Uma atendente sorriu ao vê-lo entrar. Talvez aquela fosse uma boa oportunidade de aprender.",

        "Aproxime-se da recepção e pressione E para conversar com a atendente.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 1
    // POLO TECNOLÓGICO
    // ========================================

    if (id === "tech" && this.mission === 3) {
      this.setMission(4);

      this.showDialogue("NARRADOR • POLO TECNOLÓGICO", [
        "Ao entrar no Polo Tecnológico, o protagonista encontrou computadores, equipamentos e estudantes desenvolvendo projetos.",

        "Até aquele momento, a ideia de trabalhar com tecnologia parecia distante.",

        "Mas, observando as pessoas, percebeu que cada uma estava aprendendo de uma maneira diferente.",

        "Talvez não fosse necessário dominar tudo antes de começar.",

        "Explore o laboratório e utilize um dos computadores.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 2
    // UNIVERSIDADE AURORA
    // ========================================

    if (id === "university" && this.mission === 7) {
      this.setMission(8);

      this.showDialogue("NARRADOR • UNIVERSIDADE AURORA", [
        "O campus da Universidade Aurora era maior do que o protagonista imaginava.",

        "Nos corredores, estudantes conversavam sobre trabalhos, pesquisas e planos para o futuro.",

        "Ele percebeu que, mesmo ali, ninguém parecia ter todas as respostas.",

        "A universidade não era um lugar onde as dúvidas desapareciam. Era um lugar onde novas perguntas poderiam surgir.",

        "Procure a orientadora e converse sobre suas possibilidades de formação.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 2
    // TECHNOVA
    // ========================================

    if (id === "company" && this.mission === 9) {
      this.setMission(10);

      this.showDialogue("NARRADOR • TECHNOVA", [
        "O protagonista chegou à TechNova, uma empresa que desenvolvia soluções digitais para outras organizações.",

        "Pela primeira vez, observaria de perto como era o trabalho de uma equipe de tecnologia.",

        "Ao seu redor, profissionais conversavam, analisavam problemas e testavam projetos.",

        "Aquela experiência poderia ajudá-lo a compreender a diferença entre imaginar uma profissão e conhecer sua realidade.",

        "Converse com o recrutador da TechNova.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 3
    // ========================================

    // Os acontecimentos do terceiro capítulo
    // serão ativados pelas interações internas
    // dos estabelecimentos, na Parte 4.
  }

  // ==========================================
  // SAÍDA DOS ESTABELECIMENTOS
  // ==========================================

  exitBuilding() {
    if (!this.interior) return;

    if (this.isStoryInteractionBlocked()) {
      return;
    }

    // Remove o ambiente atual.
    this.roomLayer.destroy();

    this.roomLayer = null;
    this.roomPlayer = null;

    this.interior = null;
    this.roomInteractions = [];

    // Restaura o exterior.
    this.worldLayer.setVisible(true);

    this.player = this.worldPlayer;

    // Restaura os limites da câmera.
    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);

    this.cameras.main.startFollow(this.worldPlayer, true, 0.12, 0.12);

    // Atualiza a localização.
    this.locationText.setText(
      this.expansion.getDistrict(this.worldPlayer.x, this.worldPlayer.y),
    );

    this.worldLife?.refreshLighting();
  }

  // ==========================================
  // FIM DA PARTE 3/8
  //
  // PRÓXIMA PARTE:
  // - PROGRESSÃO DAS MISSÕES
  // - LUCAS E ANA
  // - MARINA
  // - DIÁLOGOS DOS CAPÍTULOS 1 E 2
  // - PRIMEIRAS MISSÕES DO CAPÍTULO 3
  // ==========================================

  // ==========================================
  // NOVA AURORA — PARTE 4/8
  // PROGRESSÃO E NARRATIVA PRINCIPAL
  // ==========================================

  // ==========================================
  // SISTEMA DE MISSÕES
  // ==========================================

  setMission(number) {
    if (number <= this.mission) return;

    if (!Number.isInteger(number) || number >= MISSIONS.length) {
      return;
    }

    const previousMission = this.mission;

    this.mission = number;

    // Atualiza o capítulo.
    this.storyChapter = this.getStoryChapter(number);

    // ========================================
    // CAPÍTULO 1
    // ========================================

    if (number <= 6) {
      this.progression.onMissionComplete(number);
    }

    // ========================================
    // CAPÍTULOS 2 E 3
    // ========================================
    else {
      const rewards = {
        7: { xp: 30, money: 0 },
        8: { xp: 45, money: 0 },
        9: { xp: 60, money: 20 },
        10: { xp: 45, money: 0 },
        11: { xp: 100, money: 80 },

        12: { xp: 40, money: 0 },
        13: { xp: 50, money: 0 },
        14: { xp: 60, money: 0 },
        15: { xp: 70, money: 0 },
        16: { xp: 80, money: 0 },

        17: { xp: 150, money: 100 },
      };

      const reward = rewards[number];

      if (reward) {
        const chapter = number <= 11 ? 2 : 3;

        this.progression.rewardOnce(
          `chapter${chapter}-mission-${number}`,
          reward,
        );
      }
    }

    // ========================================
    // SALVAMENTO
    // ========================================

    this.progression.data.mission = number;

    this.progression.save();

    // Atualiza a interface.
    this.updateMissionHUD();
    this.refreshHUD();

    // ========================================
    // TRANSIÇÕES NARRATIVAS
    // ========================================

    // As cenas serão exibidas depois que
    // o diálogo atual terminar.

    if (number === 6 && previousMission < 6) {
      this.pendingStoryScene = "chapter1End";
    }

    if (number === 11 && previousMission < 11) {
      this.pendingStoryScene = "chapter2End";
    }

    if (number === 12 && previousMission < 12) {
      this.pendingStoryScene = "chapter3Start";
    }
  }

  // ==========================================
  // INTERAÇÕES COM O MUNDO EXTERIOR
  // ==========================================

  interactWorld(item) {
    if (!item) return;

    if (this.isStoryInteractionBlocked()) {
      return;
    }

    // ========================================
    // PORTAS
    // ========================================

    if (item.type === "door") {
      this.enterBuilding(item.id);
      return;
    }

    // ========================================
    // NPCS DA EXPANSÃO
    // ========================================

    if (item.type === "expansion-npc") {
      this.interactExpansionNPC(item.id);
      return;
    }

    // ========================================
    // MORADORES QUE CAMINHAM PELA CIDADE
    // ========================================

    if (item.id?.startsWith("walker-")) {
      const walker = this.worldLife?.getWalkerDialogue(item.id);

      if (walker) {
        this.showDialogue(walker.name, walker.dialogue);
      }

      return;
    }

    // ========================================
    // LUCAS — O AMIGO DO PROTAGONISTA
    // ========================================

    if (item.id === "lucas") {
      this.interactLucas();
      return;
    }

    // ========================================
    // ANA — A RECRUTADORA
    // ========================================

    if (item.id === "ana") {
      this.interactAna();
      return;
    }
  }

  // ==========================================
  // LUCAS — PRIMEIRO ENCONTRO
  // ==========================================

  interactLucas() {
    // ========================================
    // CAPÍTULO 1 — INÍCIO DA JORNADA
    // ========================================

    if (this.mission === 0) {
      this.setMission(1);

      this.showDialogue("LUCAS • SEU AMIGO", [
        "E aí! Finalmente você apareceu! Achei que tinha desistido de sair de casa hoje.",

        "Brincadeira, cara! Eu sei que você anda preocupado com o que vai fazer depois da escola.",

        "Eu também fico pensando nisso. Parece que todo mundo espera que a gente saiba exatamente qual profissão seguir.",

        "Mas descobri uma coisa: existe um Centro de Oportunidades aqui na cidade. Eles ajudam jovens a montar currículos, conhecer cursos e encontrar vagas.",

        "Eu pensei que seria legal você conhecer. Não precisa sair de lá empregado, nem decidir seu futuro inteiro hoje.",

        "Só vai lá, conversa com as pessoas e vê o que consegue aprender.",

        "E outra coisa: não fica se comparando com os outros. Cada pessoa começa de um lugar diferente.",

        "O Centro de Oportunidades fica perto daqui. Vamos nessa?",
      ]);

      return;
    }

    // ========================================
    // APÓS A PRIMEIRA ENTREVISTA
    // ========================================

    if (this.mission >= 6 && this.mission < 12) {
      this.showDialogue("LUCAS", [
        "Olha só quem tá começando a conhecer a cidade inteira! Kkkkk!",

        "Lembra de quando você estava preocupado porque não sabia por onde começar?",

        "Agora já fez cursos, conversou com profissionais e até participou de uma entrevista.",

        "Eu sabia que você conseguiria dar os primeiros passos.",

        "Só não esquece de aproveitar a jornada também. Não transforma cada experiência em uma competição.",
      ]);

      return;
    }

    // ========================================
    // DURANTE O CAPÍTULO 3
    // ========================================

    if (this.mission >= 12) {
      this.showDialogue("LUCAS", [
        "Fiquei sabendo que você está participando de um projeto para ajudar Nova Aurora!",

        "Cara, lembra de quando sua única preocupação era descobrir uma profissão?",

        "Agora você está pensando em resolver problemas da cidade. Quem diria, hein?",

        "Se precisar de alguém para testar seu projeto, pode contar comigo.",

        "Só não vai esquecer de colocar meu nome nos agradecimentos! Kkkkk!",
      ]);

      return;
    }

    // ========================================
    // DIÁLOGO PADRÃO
    // ========================================

    this.showDialogue("LUCAS", [
      "E aí, como estão as coisas?",

      "Eu sei que começar pode dar medo, mas você já está fazendo algo importante: procurando aprender.",

      "Continua explorando a cidade. Tenho certeza de que você vai descobrir coisas interessantes.",
    ]);
  }

  // ==========================================
  // ANA — CONVERSAS SOBRE CARREIRA
  // ==========================================

  interactAna() {
    this.showDialogue("ANA • RECRUTADORA", [
      "Olá! Meu nome é Ana. Trabalho com recrutamento e orientação profissional.",

      "Uma das perguntas que mais escuto é: 'Como conseguir meu primeiro emprego se as vagas pedem experiência?'",

      "A experiência pode começar antes de um emprego formal. Projetos, cursos, atividades voluntárias e trabalhos escolares também ajudam a desenvolver habilidades.",

      "O importante é explicar com sinceridade o que você aprendeu e o que ainda deseja aprender.",

      "E lembre-se: uma entrevista não determina o valor de uma pessoa. Ela é apenas uma etapa de um processo.",
    ]);
  }

  // ==========================================
  // NPCS DA EXPANSÃO
  // ==========================================

  interactExpansionNPC(id) {
    const person = this.expansion.getPerson(id);

    if (!person) return;

    // ========================================
    // MARINA — INÍCIO DO CAPÍTULO 2
    // ========================================

    if (id === "mentor" && this.mission === 6) {
      this.setMission(7);

      this.showDialogue("MARINA • ORIENTADORA", [
        "Você deve ser o amigo do Lucas! Sou Marina. Trabalho com orientação profissional aqui em Nova Aurora.",

        "Ele me contou que você participou da sua primeira entrevista. Como foi a experiência?",

        "Imagino que tenha sentido um pouco de nervosismo. É normal. Até profissionais experientes passam por isso.",

        "Mas quero conversar sobre uma coisa importante: encontrar um emprego é diferente de descobrir qual caminho você deseja construir.",

        "Você já pensou em fazer faculdade, um curso técnico ou desenvolver projetos por conta própria?",

        "Nenhuma dessas possibilidades precisa definir sua vida inteira. Cada uma pode ensinar algo diferente.",

        "Quero propor uma pequena jornada. Primeiro, visite a Universidade Aurora e conheça os caminhos de formação disponíveis.",

        "Depois, vamos conhecer uma empresa de tecnologia. Assim você poderá comparar o que imaginava sobre o trabalho com a realidade.",

        "Não precisamos descobrir todas as respostas hoje. Vamos começar pelas perguntas certas.",
      ]);

      return;
    }

    // ========================================
    // MARINA — CAPÍTULO 2 EM ANDAMENTO
    // ========================================

    if (id === "mentor" && this.mission >= 7 && this.mission <= 10) {
      this.showDialogue("MARINA", [
        "Que bom encontrar você novamente!",

        "Conhecer profissões é um processo. Algumas coisas vão despertar seu interesse, outras talvez não.",

        "Observe o trabalho das pessoas, faça perguntas e pense nas habilidades que você gostaria de desenvolver.",

        "Você não precisa escolher uma carreira para impressionar ninguém.",
      ]);

      return;
    }

    // ========================================
    // MARINA — CAPÍTULO 3
    // ========================================

    if (id === "mentor" && this.mission >= 11) {
      this.showDialogue("MARINA", [
        "Você percorreu um caminho interessante desde nossa primeira conversa.",

        "No começo, queria descobrir qual profissão deveria escolher.",

        "Agora está aprendendo a transformar conhecimentos em soluções para problemas reais.",

        "Isso não significa que todas as dúvidas desapareceram.",

        "Significa que você está aprendendo a caminhar mesmo sem ter todas as respostas.",

        "Continue com o projeto do Hub de Startups. Estou curiosa para descobrir o que você vai criar!",
      ]);

      return;
    }

    // ========================================
    // PERSONAGENS SECUNDÁRIOS
    // ========================================

    this.showDialogue(
      person.name,
      NPC_DIALOGUES[id] || [
        person.text || "Nova Aurora está cheia de oportunidades.",
      ],
    );
  }

  // ==========================================
  // INTERAÇÕES DENTRO DOS PRÉDIOS
  // ==========================================

  interactRoom(item) {
    if (!item) return;

    switch (item.id) {
      case "exit":
        this.exitBuilding();
        return;

      case "attendant":
        this.interactAttendant();
        return;

      case "computer":
        this.interactComputer();
        return;

      case "homeComputer":
        this.showDialogue("SEU COMPUTADOR", BUILDING_DIALOGUES.home);
        return;

      case "marketInfo":
        this.showDialogue("MERCADO AURORA", BUILDING_DIALOGUES.market);
        return;

      case "cafeInfo":
        this.showDialogue("CAFÉ DO BAIRRO", BUILDING_DIALOGUES.cafe);
        return;

      case "expansionInfo":
        this.interactExpansionRoom(item.buildingId);
        return;

      default:
        return;
    }
  }

  // ==========================================
  // INTERAÇÕES DOS ESTABELECIMENTOS
  // ==========================================

  interactExpansionRoom(id) {
    // ========================================
    // CAPÍTULO 2 — UNIVERSIDADE
    // ========================================

    if (id === "university" && this.mission === 8) {
      this.setMission(9);

      this.showDialogue("ORIENTADORA • UNIVERSIDADE", [
        "Olá! Seja bem-vindo à Universidade Aurora. Marina me contou que você está conhecendo diferentes caminhos profissionais.",

        "Muitos jovens chegam aqui com medo de escolher o curso errado.",

        "Mas estudar não é apenas se preparar para uma profissão. É também aprender a pesquisar, pensar criticamente e descobrir novos interesses.",

        "Existem diferentes opções de formação: cursos técnicos, graduações, projetos práticos e várias outras experiências.",

        "Cada caminho oferece possibilidades e exige dedicação. O importante é pesquisar antes de tomar decisões.",

        "Você pode conversar com estudantes, conhecer as disciplinas e entender como é o cotidiano de cada área.",

        "Agora, que tal observar como tudo isso aparece no mercado de trabalho?",

        "Visite a TechNova e converse com o recrutador. Ele poderá mostrar como diferentes profissionais trabalham juntos.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 2 — TECHNOVA
    // ========================================

    if (id === "company" && this.mission === 10) {
      this.setMission(11);

      this.showDialogue("RECRUTADOR • TECHNOVA", [
        "Bem-vindo à TechNova! Sou responsável por acompanhar novos profissionais e candidatos.",

        "Talvez você imagine que uma empresa de tecnologia seja formada apenas por programadores.",

        "Mas aqui temos designers, desenvolvedores, analistas, profissionais de atendimento, gestores e muitas outras pessoas.",

        "Cada projeto começa com um problema. Precisamos compreender as necessidades, planejar soluções, criar protótipos e realizar testes.",

        "Conhecimento técnico é importante, mas comunicação, responsabilidade e colaboração também fazem diferença.",

        "Você ainda não precisa saber tudo. Queremos profissionais dispostos a aprender e a melhorar constantemente.",

        "Espero que esta visita tenha ajudado você a perceber quantos caminhos existem dentro de uma mesma área.",

        "Parabéns por concluir esta etapa da sua jornada. Continue explorando as oportunidades que Nova Aurora oferece.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 3 — HUB DE STARTUPS
    // PRIMEIRO DESAFIO
    // ========================================

    if (id === "startup" && this.mission === 11) {
      this.setMission(12);

      this.showDialogue("DAVI • HUB DE STARTUPS", [
        "Você deve ser o jovem de quem Marina falou! Prazer, meu nome é Davi.",

        "Trabalho com projetos e empreendedorismo aqui no Hub de Startups.",

        "Ela me contou que você visitou empresas, conheceu profissões e participou de uma entrevista.",

        "Isso é ótimo. Mas tenho uma pergunta: o que você pretende fazer com tudo o que aprendeu?",

        "Estamos trabalhando em um desafio que envolve um problema da própria cidade.",

        "Muitos jovens de Nova Aurora procuram cursos, empregos e atividades, mas não sabem onde encontrar essas informações.",

        "Algumas oportunidades são divulgadas em lugares diferentes. Outras acabam passando despercebidas.",

        "Queremos criar uma solução que ajude as pessoas a descobrir o que a cidade oferece.",

        "Mas não vamos começar construindo um aplicativo ou um site sem entender o problema.",

        "Primeiro precisamos ouvir quem realmente vai utilizar a solução.",

        "Visite o Centro Comunitário e converse com Clara. Ela conhece bem as necessidades dos moradores.",

        "Depois vamos pensar em como transformar essas informações em um projeto.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 3 — CENTRO COMUNITÁRIO
    // INVESTIGAÇÃO DO PROBLEMA
    // ========================================

    if (id === "community" && this.mission === 12) {
      this.setMission(13);

      this.showDialogue("CLARA • CENTRO COMUNITÁRIO", [
        "Olá! Bem-vindo ao Centro Comunitário. Eu sou Clara.",

        "Davi me contou que você está tentando criar uma solução para ajudar os jovens da cidade.",

        "Vou contar uma coisa que acontece por aqui com frequência.",

        "Na semana passada, tivemos inscrições para um curso gratuito. Algumas pessoas ficaram sabendo, mas muitos jovens perderam o prazo.",

        "Não foi falta de interesse. Eles simplesmente não receberam a informação.",

        "Também temos moradores procurando trabalho, atividades culturais e programas de formação.",

        "O problema é que essas oportunidades estão espalhadas em muitos lugares.",

        "Uma plataforma organizada poderia ajudar. Mas ela precisa funcionar bem para pessoas com diferentes níveis de familiaridade com tecnologia.",

        "Informações claras, letras legíveis e uma navegação simples seriam muito importantes.",

        "E não podemos esquecer de manter os dados atualizados. Uma vaga encerrada não deveria continuar aparecendo como disponível.",

        "Agora você já conhece melhor o problema.",

        "Visite a Indústria Aurora. André poderá explicar como transformar uma ideia em um projeto organizado.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 3 — INDÚSTRIA AURORA
    // PLANEJAMENTO
    // ========================================

    if (id === "factory" && this.mission === 13) {
      this.setMission(14);

      this.showDialogue("ANDRÉ • INDÚSTRIA AURORA", [
        "Bem-vindo à Indústria Aurora! Sou André, responsável por acompanhar parte dos processos de produção.",

        "Clara me contou sobre seu projeto. Parece uma ideia interessante.",

        "Mas quero mostrar uma coisa: antes de produzir qualquer coisa, precisamos planejar.",

        "Aqui na indústria, uma atividade depende da outra. Se um processo falha, os próximos podem ser afetados.",

        "Por isso, definimos objetivos, etapas, responsabilidades, recursos e critérios de qualidade.",

        "Seu projeto também precisa disso.",

        "Primeiro, identifique o que é essencial. Talvez começar com uma lista de cursos e oportunidades seja suficiente.",

        "Depois, crie uma versão simples. Mostre aos moradores, observe como utilizam e faça melhorias.",

        "Não tente resolver todos os problemas da cidade de uma vez.",

        "Comece pequeno, faça bem-feito e aprenda com os resultados.",

        "Agora visite o Centro Logístico. Lá você entenderá como organizar recursos e trabalhar com prioridades.",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 3 — CENTRO LOGÍSTICO
    // EXECUÇÃO E ORGANIZAÇÃO
    // ========================================

    if (id === "logistics" && this.mission === 14) {
      this.setMission(15);

      this.showDialogue("EQUIPE • CENTRO LOGÍSTICO", [
        "Olá! Bem-vindo ao Centro Logístico de Nova Aurora.",

        "Aqui precisamos organizar recursos, transportes, prazos e atividades para que tudo funcione.",

        "Uma boa ideia pode falhar quando não existe organização.",

        "Por isso, aprendemos a definir prioridades e acompanhar o que já foi feito.",

        "No seu projeto, você pode começar reunindo as informações mais importantes.",

        "Depois, será necessário verificar as fontes, atualizar os conteúdos e testar se as pessoas conseguem encontrar o que procuram.",

        "Outra questão importante é pensar em como a solução continuará funcionando no futuro.",

        "Talvez você precise de parceiros, colaboradores ou instituições dispostas a contribuir.",

        "E não esqueça de ouvir os usuários. Uma solução precisa continuar útil para as pessoas.",

        "Agora você já tem as informações necessárias para apresentar uma proposta inicial.",

        "Retorne ao Hub de Startups. Davi está esperando para conhecer seu projeto!",
      ]);

      return;
    }

    // ========================================
    // CAPÍTULO 3 — APRESENTAÇÃO DO PROJETO
    // ========================================

    if (id === "startup" && this.mission === 15) {
      this.setMission(16);

      this.pendingFinalChoice = true;

      this.showDialogue("DAVI • APRESENTAÇÃO FINAL", [
        "Você voltou! Estava curioso para descobrir o que aprendeu durante sua investigação.",

        "Então, me conte: qual problema deseja resolver?",

        "PROTAGONISTA: 'Muitos jovens de Nova Aurora deixam de conhecer oportunidades porque as informações estão espalhadas.'",

        "PROTAGONISTA: 'Pensei em uma plataforma simples que reúna cursos, vagas, atividades e informações úteis da cidade.'",

        "DAVI: 'Muito interessante! E como pretende começar?'",

        "PROTAGONISTA: 'Primeiro quero organizar as informações essenciais, verificar se estão corretas e testar com moradores.'",

        "PROTAGONISTA: 'Depois poderei melhorar o projeto com base no que as pessoas realmente precisarem.'",

        "DAVI: 'Essa é uma abordagem responsável. Você começou ouvindo as pessoas antes de pensar na tecnologia.'",

        "MARINA: 'E percebeu como todas as experiências anteriores ajudaram nessa decisão?'",

        "MARINA: 'A entrevista ensinou sobre comunicação. A universidade mostrou diferentes caminhos. A TechNova apresentou o trabalho em equipe.'",

        "MARINA: 'A comunidade mostrou o problema, enquanto a indústria e a logística ajudaram você a pensar na execução.'",

        "DAVI: 'Agora falta uma decisão importante.'",

        "DAVI: 'Como você deseja desenvolver esse projeto daqui para frente?'",

        "NARRADOR: 'O jovem percebeu que, pela primeira vez, não estava esperando alguém decidir seu futuro por ele.'",

        "NARRADOR: 'Ele ainda tinha dúvidas, mas agora possuía conhecimentos, experiências e pessoas dispostas a ajudar.'",

        "NARRADOR: 'Chegou a hora de escolher um caminho.'",
      ]);

      return;
    }

    // ========================================
    // DIÁLOGOS PADRÃO DOS PRÉDIOS
    // ========================================

    const building = this.getBuilding(id);

    this.showDialogue(
      building?.name || "INFORMAÇÕES",
      BUILDING_DIALOGUES[id] || [
        "Explore este ambiente e descubra novas possibilidades.",
      ],
    );
  }

  // ==========================================
  // ATENDENTE — CAPÍTULO 1
  // ==========================================

  interactAttendant() {
    // ========================================
    // PREPARAÇÃO DO CURRÍCULO
    // ========================================

    if (this.mission === 2) {
      this.setMission(3);

      this.showDialogue("ATENDENTE • CENTRO DE OPORTUNIDADES", [
        "Bom dia! Seja bem-vindo. Como posso ajudar?",

        "PROTAGONISTA: 'Estou procurando meu primeiro emprego, mas nunca trabalhei antes.'",

        "ATENDENTE: 'Entendo. Essa é uma situação comum entre jovens que estão começando.'",

        "ATENDENTE: 'Um currículo não precisa apresentar apenas empregos anteriores.'",

        "ATENDENTE: 'Você também pode incluir sua escolaridade, cursos, projetos, atividades voluntárias e habilidades relevantes.'",

        "ATENDENTE: 'O importante é apresentar informações verdadeiras e organizar tudo de maneira clara.'",

        "PROTAGONISTA: 'Então eu posso colocar os projetos que fiz na escola?'",

        "ATENDENTE: 'Claro! Projetos podem demonstrar iniciativa, organização, criatividade e trabalho em equipe.'",

        "ATENDENTE: 'Tenho uma sugestão: visite o Polo Tecnológico e conheça algumas áreas profissionais.'",

        "ATENDENTE: 'Depois, volte aqui. Podemos realizar uma entrevista simulada para você praticar.'",

        "PROTAGONISTA: 'Obrigado! Acho que estou começando a entender por onde seguir.'",
      ]);

      return;
    }

    // ========================================
    // PRIMEIRA ENTREVISTA
    // ========================================

    if (this.mission === 5) {
      this.progression.startInterview((answer) => {
        this.setMission(6);

        const messages = {
          aprendizado:
            "Demonstrar vontade de aprender é importante, principalmente para quem está começando. Reconhecer o que ainda não sabe também é uma atitude profissional.",

          projetos:
            "Projetos pessoais podem revelar iniciativa, dedicação e capacidade de resolver problemas.",

          comunicacao:
            "A comunicação ajuda a compreender necessidades, trabalhar com outras pessoas e resolver conflitos.",
        };

        this.showDialogue("ATENDENTE • RESULTADO DA ENTREVISTA", [
          messages[answer] || messages.aprendizado,

          "Você conseguiu apresentar suas ideias com clareza. Nem todas as respostas foram perfeitas, mas isso faz parte de uma primeira experiência.",

          "O resultado de uma entrevista depende de vários fatores. O mais importante agora é refletir sobre o que aprendeu.",

          "PROTAGONISTA: 'Eu estava nervoso, mas acho que consegui me sair melhor do que imaginava.'",

          "ATENDENTE: 'E isso já representa um avanço. Continue estudando, conhecendo pessoas e buscando oportunidades.'",

          "ATENDENTE: 'Parabéns por ter enfrentado essa experiência. Seu caminho está apenas começando.'",
        ]);
      });

      return;
    }

    // ========================================
    // VISITAS POSTERIORES
    // ========================================

    this.showDialogue("ATENDENTE", [
      "Que bom ver você novamente!",

      "Lembre-se de atualizar seu currículo conforme aprender novas habilidades e participar de projetos.",

      "Cada experiência pode contribuir para sua formação. Continue se desenvolvendo!",
    ]);
  }

  // ==========================================
  // COMPUTADOR DO POLO TECNOLÓGICO
  // ==========================================

  interactComputer() {
    // ========================================
    // ESCOLHA DE INTERESSE PROFISSIONAL
    // ========================================

    if (this.mission === 4) {
      this.progression.chooseCareer((career) => {
        this.setMission(5);

        const careers = {
          programacao:
            "Programação permite desenvolver sistemas, aplicativos e outras soluções digitais. É uma área que exige raciocínio, criatividade e aprendizado constante.",

          design:
            "Design combina comunicação, criatividade e resolução de problemas. Um projeto precisa considerar quem vai utilizá-lo.",

          empreendedorismo:
            "Empreendedorismo envolve identificar necessidades, desenvolver soluções e administrar recursos de maneira responsável.",
        };

        this.showDialogue("POLO TECNOLÓGICO", [
          careers[career] ||
            "Existem muitas áreas profissionais que podem combinar com diferentes habilidades e interesses.",

          "NARRADOR: 'O protagonista observou as possibilidades na tela e percebeu que cada profissão exigia conhecimentos diferentes.'",

          "NARRADOR: 'Nenhuma escolha parecia oferecer um futuro completamente previsível.'",

          "Mas uma coisa ficou clara: ele não precisava dominar uma área inteira para começar a aprender.",

          "Sua escolha representa um interesse inicial, não uma decisão definitiva.",

          "Agora volte ao Centro de Oportunidades e participe da entrevista simulada.",
        ]);
      });

      return;
    }

    // ========================================
    // ACESSO LIVRE AO COMPUTADOR
    // ========================================

    this.showDialogue("COMPUTADOR • PESQUISA PROFISSIONAL", [
      "Você encontra informações sobre cursos, carreiras e projetos disponíveis em diferentes áreas.",

      "Aprender a pesquisar, analisar fontes e organizar conhecimentos é útil em qualquer profissão.",

      "Talvez a habilidade mais importante seja continuar aprendendo, mesmo quando as tecnologias e oportunidades mudarem.",
    ]);
  }

  // ==========================================
  // FIM DA PARTE 4/8
  //
  // PRÓXIMA PARTE:
  // - SISTEMA DE DIÁLOGOS
  // - TRANSIÇÕES ENTRE CAPÍTULOS
  // - ESCOLHAS FINAIS
  // - CONEXÃO DO PRÓLOGO AO DESFECHO
  // ==========================================

  // ==========================================
  // NOVA AURORA — PARTE 5/8
  // DIÁLOGOS, CAPÍTULOS E ESCOLHAS
  // ==========================================

  // ==========================================
  // DIVIDIR DIÁLOGOS EM PÁGINAS
  // ==========================================

  splitDialogue(message, maxLength = 205) {
    const parts = Array.isArray(message) ? message : [message];

    const pages = [];

    for (const part of parts) {
      const words = String(part ?? "")
        .trim()
        .split(/\s+/);

      let current = "";

      for (const word of words) {
        if (!word) continue;

        const next = current ? `${current} ${word}` : word;

        if (current && next.length > maxLength) {
          pages.push(current);
          current = word;
        } else {
          current = next;
        }
      }

      if (current) {
        pages.push(current);
      }
    }

    return pages.length ? pages : [""];
  }

  // ==========================================
  // ABRIR DIÁLOGO
  // ==========================================

  showDialogue(title, message) {
    this.dialogueOpen = true;

    this.dialogueSpeaker = title;

    this.dialoguePages = this.splitDialogue(message);

    this.dialoguePageIndex = 0;

    this.dialogueBg.setVisible(true);
    this.dialogueAccent.setVisible(true);

    this.dialogueTitle.setText(title).setVisible(true);

    this.dialogueText.setVisible(true);
    this.dialogueHint.setVisible(true);
    this.dialoguePageCounter.setVisible(true);

    this.showDialoguePage();
    this.hideInteractionPrompt();
  }

  // ==========================================
  // MOSTRAR UMA PÁGINA DO DIÁLOGO
  // ==========================================

  showDialoguePage() {
    this.dialogueFullText = this.dialoguePages[this.dialoguePageIndex] || "";

    this.dialogueReveal = 0;
    this.dialogueTimer = 0;

    this.dialogueText.setText("");

    this.dialoguePageCounter.setText(
      `${this.dialoguePageIndex + 1} / ${this.dialoguePages.length}`,
    );

    this.dialogueHint.setText("E  REVELAR");
  }

  // ==========================================
  // EFEITO DE DIGITAÇÃO
  // ==========================================

  updateDialogue(delta) {
    if (!this.dialogueOpen) return;

    if (this.dialogueReveal >= this.dialogueFullText.length) {
      return;
    }

    this.dialogueTimer += Math.min(delta, 80);

    const characters = Math.floor(this.dialogueTimer / 17);

    if (characters <= 0) {
      return;
    }

    this.dialogueTimer %= 17;

    this.dialogueReveal = Math.min(
      this.dialogueReveal + characters,
      this.dialogueFullText.length,
    );

    this.dialogueText.setText(
      this.dialogueFullText.slice(0, this.dialogueReveal),
    );

    if (this.dialogueReveal === this.dialogueFullText.length) {
      this.dialogueHint.setText(
        this.dialoguePageIndex < this.dialoguePages.length - 1
          ? "E  PRÓXIMA PÁGINA"
          : "E  CONTINUAR",
      );
    }
  }

  // ==========================================
  // AVANÇAR A CONVERSA
  // ==========================================

  advanceDialogue() {
    if (!this.dialogueOpen) {
      return;
    }

    // Primeiro toque: revela o texto.
    if (this.dialogueReveal < this.dialogueFullText.length) {
      this.dialogueReveal = this.dialogueFullText.length;

      this.dialogueText.setText(this.dialogueFullText);

      this.dialogueHint.setText(
        this.dialoguePageIndex < this.dialoguePages.length - 1
          ? "E  PRÓXIMA PÁGINA"
          : "E  CONTINUAR",
      );

      return;
    }

    // Próxima página.
    if (this.dialoguePageIndex < this.dialoguePages.length - 1) {
      this.dialoguePageIndex++;

      this.showDialoguePage();
      return;
    }

    // Terminou toda a conversa.
    this.closeDialogue();
  }

  // ==========================================
  // FECHAR DIÁLOGO E CONTINUAR HISTÓRIA
  // ==========================================

  closeDialogue() {
    if (!this.dialogueOpen) {
      return;
    }

    const finishedSpeaker = this.dialogueSpeaker;

    this.dialogueOpen = false;

    this.dialogueBg.setVisible(false);
    this.dialogueAccent.setVisible(false);
    this.dialogueTitle.setVisible(false);
    this.dialogueText.setVisible(false);
    this.dialogueHint.setVisible(false);
    this.dialoguePageCounter.setVisible(false);

    // Remove efeitos de hover.
    if (this.dialogueHoverOutline) {
      this.tweens.killTweensOf(this.dialogueHoverOutline);

      this.dialogueHoverOutline.setAlpha(0);
    }

    this.hudHover?.refresh();

    // ========================================
    // 1. ENCERRAMENTO DAS CENAS NARRATIVAS
    // ========================================

    if (this.storyTransitionActive) {
      this.finishStoryScene();
      return;
    }

    // ========================================
    // 2. ESCOLHA FINAL
    // ========================================

    if (this.pendingFinalChoice) {
      this.pendingFinalChoice = false;

      this.showFinalChoice();
      return;
    }

    // ========================================
    // 3. CONSEQUÊNCIA DA ESCOLHA
    // ========================================

    if (this.finalDialoguePending) {
      this.finalDialoguePending = false;

      this.pendingEndingScreen = true;

      this.showDialogue("NARRADOR • EPÍLOGO", FINAL_MESSAGE);

      return;
    }

    // ========================================
    // 4. FINALIZAÇÃO DO EPÍLOGO
    // ========================================

    if (this.pendingEndingScreen) {
      this.pendingEndingScreen = false;

      // Tela construída na Parte 6.
      this.showStoryEnding();
      return;
    }

    // ========================================
    // 5. TRANSIÇÃO ENTRE CAPÍTULOS
    // ========================================

    if (this.pendingStoryScene) {
      const nextScene = this.pendingStoryScene;

      this.pendingStoryScene = null;

      this.playStoryScene(nextScene);
      return;
    }

    // ========================================
    // 6. INÍCIO DO CAPÍTULO 2
    // ========================================

    if (finishedSpeaker === "MARINA • ORIENTADORA" && this.mission === 7) {
      this.playStoryScene("chapter2Start");

      return;
    }

    // ========================================
    // 7. RETOMADA DA ESCOLHA FINAL
    // ========================================
    //
    // Caso o jogador tenha fechado o jogo
    // depois da apresentação do projeto.
    //
    // O progresso permanece salvo e a
    // escolha pode ser retomada.
    // ========================================

    if (this.mission === 16 && !this.finalChoice && !this.storyChoiceOpen) {
      this.showFinalChoice();
    }
  }

  // ==========================================
  // ESCOLHA FINAL — INTERFACE
  // ==========================================

  showFinalChoice() {
    if (this.storyChoiceOpen || this.storyEndingOpen) {
      return;
    }

    this.storyChoiceOpen = true;

    this.hideInteractionPrompt();

    const layer = this.add.container(0, 0).setScrollFactor(0).setDepth(600);

    this.storyChoiceLayer = layer;

    // ========================================
    // FUNDO DA CENA
    // ========================================

    const overlay = this.add.rectangle(400, 300, 800, 600, 0x06141f, 0.98);

    const shadow = this.add.rectangle(404, 306, 716, 492, 0x000000, 0.4);

    const panel = this.add
      .rectangle(400, 297, 716, 492, 0x112f3e)
      .setStrokeStyle(3, C.mint);

    const accent = this.add.rectangle(400, 55, 710, 5, C.gold);

    layer.add([overlay, shadow, panel, accent]);

    // ========================================
    // TÍTULO DA DECISÃO
    // ========================================

    const heading = this.add
      .text(400, 103, "O FUTURO COMEÇA AGORA", {
        fontFamily: "Arial, sans-serif",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#ffe1a3",
        resolution: 3,
      })
      .setOrigin(0.5);

    const subtitle = this.add
      .text(400, 146, "Qual caminho você deseja seguir?", {
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        color: "#e1f4ec",
        resolution: 3,
      })
      .setOrigin(0.5);

    const description = this.add
      .text(400, 177, "Sua decisão definirá como o projeto poderá crescer.", {
        fontFamily: "Arial, sans-serif",
        fontSize: "11px",
        color: "#a6d6ca",
        resolution: 3,
      })
      .setOrigin(0.5);

    layer.add([heading, subtitle, description]);

    // ========================================
    // CAMINHOS DISPONÍVEIS
    // ========================================

    const choices = [
      {
        id: "tecnologia",
        key: "1",
        title: "O CAMINHO DA TECNOLOGIA",
        subtitle: "Criar uma plataforma para conectar pessoas.",
        color: 0x367b91,
      },
      {
        id: "comunidade",
        key: "2",
        title: "O CAMINHO DA COMUNIDADE",
        subtitle: "Unir moradores, escolas e instituições.",
        color: 0x347b62,
      },
      {
        id: "empreendedorismo",
        key: "3",
        title: "O CAMINHO DO EMPREENDEDORISMO",
        subtitle: "Transformar a ideia em um projeto sustentável.",
        color: 0x856c46,
      },
    ];

    // ========================================
    // REGISTRAR DECISÃO
    // ========================================

    const selectChoice = (choice) => {
      if (!this.storyChoiceOpen) {
        // ========================================
        // TESTE VISUAL — NÃO SALVAR PROGRESSO
        // ========================================
        if (this.previewFinalChoice) {
          this.previewFinalChoice = false;
          this.storyChoiceOpen = false;

          if (this.choiceKeyboardHandler) {
            this.input.keyboard.off("keydown", this.choiceKeyboardHandler);
            this.choiceKeyboardHandler = null;
          }

          layer.destroy();
          this.storyChoiceLayer = null;
          return;
        }
        if (this.previewFinalChoice) {
          this.previewFinalChoice = false;
          this.storyChoiceOpen = false;

          if (this.choiceKeyboardHandler) {
            this.input.keyboard.off("keydown", this.choiceKeyboardHandler);

            this.choiceKeyboardHandler = null;
          }

          layer.destroy();
          this.storyChoiceLayer = null;

          return;
        }
        return;
      }

      this.storyChoiceOpen = false;

      // Remove o controle temporário.
      if (this.choiceKeyboardHandler) {
        this.input.keyboard.off("keydown", this.choiceKeyboardHandler);

        this.choiceKeyboardHandler = null;
      }

      layer.destroy();

      this.storyChoiceLayer = null;

      // ======================================
      // SALVAR A ESCOLHA
      // ======================================

      this.finalChoice = choice.id;

      this.progression.data.finalChoice = choice.id;

      this.progression.save();

      // Concluir a missão principal.
      this.setMission(17);

      // ======================================
      // CONSEQUÊNCIAS NARRATIVAS
      // ======================================

      const ending = STORY_ENDINGS[choice.id];

      this.finalDialoguePending = true;

      this.showDialogue(`NARRADOR • ${ending.title}`, [
        "NARRADOR: 'A apresentação terminou, mas o projeto de Nova Aurora estava apenas começando.'",

        ...ending.dialogue,

        "A escolha não resolveu todos os problemas. Novos desafios surgiriam e novas decisões precisariam ser tomadas.",

        "Mas o protagonista já não era a mesma pessoa que havia acordado preocupado naquela primeira manhã.",

        "Ele havia descoberto que não precisava enfrentar o futuro sozinho.",

        "MARINA: 'Seu caminho pode mudar muitas vezes. E tudo bem. O importante é continuar aprendendo e agindo com responsabilidade.'",

        "LUCAS: 'Olha só! Quem diria que aquela nossa conversa perto da avenida ia terminar nisso tudo? Kkkkk!'",

        "NARRADOR: 'O jovem sorriu. Pela primeira vez em muito tempo, pensar no futuro não parecia apenas assustador.'",
      ]);
    };

    // ========================================
    // CRIAR OS TRÊS CARTÕES
    // ========================================

    choices.forEach((choice, index) => {
      const y = 257 + index * 86;

      const card = this.add
        .rectangle(400, y, 628, 72, 0x1c4353)
        .setStrokeStyle(2, 0x5c9c94)
        .setInteractive({
          useHandCursor: true,
        });

      const keyBox = this.add
        .rectangle(121, y, 40, 40, choice.color)
        .setStrokeStyle(2, C.gold);

      const keyText = this.add
        .text(121, y, choice.key, {
          fontFamily: "Arial, sans-serif",
          fontSize: "22px",
          fontStyle: "bold",
          color: "#ffffff",
          resolution: 3,
        })
        .setOrigin(0.5);

      const choiceTitle = this.add.text(160, y - 17, choice.title, {
        fontFamily: "Arial, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 3,
      });

      const choiceSubtitle = this.add.text(160, y + 10, choice.subtitle, {
        fontFamily: "Arial, sans-serif",
        fontSize: "11px",
        color: "#bce1d5",
        resolution: 3,
      });

      // ======================================
      // HOVER DO CARTÃO
      // ======================================

      card.on("pointerover", () => {
        card.setFillStyle(0x2c6470);

        card.setStrokeStyle(2, C.gold);

        choiceTitle.setColor("#ffe1a3");
      });

      card.on("pointerout", () => {
        card.setFillStyle(0x1c4353);

        card.setStrokeStyle(2, 0x5c9c94);

        choiceTitle.setColor("#ffffff");
      });

      // ======================================
      // CLIQUE DO JOGADOR
      // ======================================

      card.on("pointerdown", () => {
        selectChoice(choice);
      });

      layer.add([card, keyBox, keyText, choiceTitle, choiceSubtitle]);
    });

    // ========================================
    // INSTRUÇÕES DA INTERFACE
    // ========================================

    const footer = this.add
      .text(400, 532, "CLIQUE EM UMA OPÇÃO OU PRESSIONE 1, 2 OU 3", {
        fontFamily: "Arial, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#a9d8c8",
        resolution: 3,
      })
      .setOrigin(0.5);

    layer.add(footer);

    // ========================================
    // SELEÇÃO PELO TECLADO
    // ========================================

    this.choiceKeyboardHandler = (event) => {
      if (event.repeat) {
        return;
      }

      const number = Number(event.key);

      if (number >= 1 && number <= 3) {
        selectChoice(choices[number - 1]);
      }
    };

    this.input.keyboard.on("keydown", this.choiceKeyboardHandler);
  }

  // ==========================================
  // FIM DA PARTE 5/8
  //
  // PRÓXIMA PARTE:
  // - TELA FINAL CINEMATOGRÁFICA
  // - CRÉDITOS
  // - RETORNO AO MUNDO
  // - CONTINUIDADE APÓS O FINAL
  // ==========================================

  // ==========================================
  // NOVA AURORA — PARTE 6/8
  // ENCERRAMENTO, CRÉDITOS E EPÍLOGO
  // ==========================================

  // ==========================================
  // INFORMAÇÕES DO FINAL ESCOLHIDO
  // ==========================================

  getFinalResult() {
    const choice = this.finalChoice || this.progression?.data?.finalChoice;

    const results = {
      tecnologia: {
        title: "UM FUTURO CONECTADO",
        category: "TECNOLOGIA",
        color: 0x68c9e0,

        summary:
          "Você escolheu usar a tecnologia para aproximar os moradores das oportunidades de Nova Aurora.",

        reflection: "A tecnologia ganha valor quando resolve problemas reais.",
      },

      comunidade: {
        title: "UM FUTURO COMPARTILHADO",
        category: "COMUNIDADE",
        color: 0x83dfb2,

        summary:
          "Você escolheu unir pessoas e instituições para construir novas oportunidades em conjunto.",

        reflection:
          "Grandes transformações também começam com pequenas ações coletivas.",
      },

      empreendedorismo: {
        title: "UM FUTURO DE POSSIBILIDADES",
        category: "EMPREENDEDORISMO",
        color: 0xffd28d,

        summary:
          "Você escolheu transformar uma necessidade da cidade em um projeto empreendedor.",

        reflection:
          "Uma ideia se torna valiosa quando é desenvolvida com responsabilidade.",
      },
    };

    return (
      results[choice] || {
        title: "UM NOVO COMEÇO",
        category: "NOVA AURORA",
        color: C.mint,

        summary:
          "Você concluiu sua jornada e descobriu novas possibilidades para o futuro.",

        reflection: "Cada experiência representa uma oportunidade de aprender.",
      }
    );
  }

  // ==========================================
  // TELA CINEMATOGRÁFICA DE ENCERRAMENTO
  // ==========================================

  showStoryEnding() {
    // Evita criar duas telas simultaneamente.
    if (this.storyEndingOpen) {
      return;
    }

    this.storyEndingOpen = true;
    this.storyEndingShown = true;

    // Remove os elementos de interação
    // que poderiam ficar visíveis atrás da tela.
    this.hideInteractionPrompt();

    // Recupera o final escolhido.
    const result = this.getFinalResult();

    // ========================================
    // CAMADA DO ENCERRAMENTO
    // ========================================

    const layer = this.add
      .container(0, 0)
      .setScrollFactor(0)
      .setDepth(650)
      .setAlpha(0);

    this.storyEndingLayer = layer;

    // ========================================
    // FUNDO ESCURO
    // ========================================

    const background = this.add.rectangle(400, 300, 800, 600, 0x06141e, 0.99);

    // Evita que cliques atravessem
    // a tela final.
    background.setInteractive();

    layer.add(background);

    // ========================================
    // DECORAÇÃO DO FUNDO
    // ========================================

    const graphics = this.add.graphics();

    // Linhas decorativas.
    graphics.lineStyle(1, 0x2f6670, 0.32);

    for (let x = 40; x <= 760; x += 40) {
      graphics.lineBetween(x, 0, x, 600);
    }

    for (let y = 40; y <= 560; y += 40) {
      graphics.lineBetween(0, y, 800, y);
    }

    // Moldura externa.
    graphics.lineStyle(3, 0x64b99a, 0.9);

    graphics.strokeRect(39, 32, 722, 536);

    // Cantos iluminados.
    graphics.lineStyle(4, C.gold, 0.9);

    const corners = [
      [42, 35, 1, 1],
      [758, 35, -1, 1],
      [42, 565, 1, -1],
      [758, 565, -1, -1],
    ];

    for (const [x, y, dx, dy] of corners) {
      graphics.lineBetween(x, y, x + dx * 28, y);

      graphics.lineBetween(x, y, x, y + dy * 28);
    }

    layer.add(graphics);

    // ========================================
    // PAINEL PRINCIPAL
    // ========================================

    const panelShadow = this.add.rectangle(405, 306, 658, 474, 0x000000, 0.34);

    const panel = this.add
      .rectangle(400, 300, 658, 474, 0x112e3c)
      .setStrokeStyle(2, 0x498978);

    const topAccent = this.add.rectangle(400, 66, 650, 5, result.color);

    layer.add([panelShadow, panel, topAccent]);

    // ========================================
    // ETIQUETA SUPERIOR
    // ========================================

    const chapterLabel = this.add
      .text(400, 90, "CAPÍTULO 3 CONCLUÍDO", {
        fontFamily: "Arial, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#94d8c0",
        resolution: 3,
      })
      .setOrigin(0.5);

    // ========================================
    // TÍTULO PRINCIPAL
    // ========================================

    const gameTitle = this.add
      .text(400, 130, "NOVA AURORA", {
        fontFamily: "Arial, sans-serif",
        fontSize: "35px",
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 3,
      })
      .setOrigin(0.5);

    const gameSubtitle = this.add
      .text(400, 165, "GERAÇÃO Z • NOVOS CAMINHOS", {
        fontFamily: "Arial, sans-serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#a7dbc7",
        resolution: 3,
      })
      .setOrigin(0.5);

    layer.add([chapterLabel, gameTitle, gameSubtitle]);

    // ========================================
    // EMBLEMA DA CONQUISTA
    // ========================================

    const emblem = this.add.graphics();

    // Sombra externa.
    emblem.fillStyle(0x071820, 0.8);

    emblem.fillCircle(400, 224, 34);

    // Anel principal.
    emblem.lineStyle(3, result.color, 1);

    emblem.strokeCircle(400, 224, 28);

    // Interior.
    emblem.fillStyle(0x244b58, 1);

    emblem.fillCircle(400, 224, 24);

    // Pequena estrela em pixel art.
    emblem.fillStyle(C.gold, 1);

    emblem.fillRect(397, 207, 6, 34);

    emblem.fillRect(383, 221, 34, 6);

    emblem.fillRect(391, 215, 18, 18);

    emblem.fillStyle(0xffffff, 1);

    emblem.fillRect(398, 218, 4, 12);

    layer.add(emblem);

    // ========================================
    // RESULTADO DA ESCOLHA
    // ========================================

    const resultLabel = this.add
      .text(400, 273, "SEU CAMINHO", {
        fontFamily: "Arial, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#91c8b5",
        resolution: 3,
      })
      .setOrigin(0.5);

    const resultTitle = this.add
      .text(400, 297, result.title, {
        fontFamily: "Arial, sans-serif",
        fontSize: "21px",
        fontStyle: "bold",
        color: "#ffe1a3",
        resolution: 3,
        align: "center",
      })
      .setOrigin(0.5);

    const resultDescription = this.add
      .text(400, 335, result.summary, {
        fontFamily: "Arial, sans-serif",
        fontSize: "13px",
        color: "#e2f1eb",
        align: "center",
        wordWrap: {
          width: 515,
        },
        resolution: 3,
      })
      .setOrigin(0.5, 0);

    layer.add([resultLabel, resultTitle, resultDescription]);

    // ========================================
    // SEPARADOR
    // ========================================

    const separator = this.add.graphics();

    separator.lineStyle(1, 0x5a9e8c, 0.65);

    separator.lineBetween(175, 396, 625, 396);

    layer.add(separator);

    // ========================================
    // MENSAGEM FINAL
    // ========================================

    const finalQuote = this.add
      .text(400, 414, "O FUTURO É CONSTRUÍDO A CADA ESCOLHA.", {
        fontFamily: "Arial, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#a8e9ca",
        resolution: 3,
        align: "center",
      })
      .setOrigin(0.5);

    layer.add(finalQuote);

    // ========================================
    // BOTÃO PARA CONTINUAR
    // ========================================

    const buttonBg = this.add
      .rectangle(400, 467, 310, 44, 0x276b58)
      .setStrokeStyle(2, C.gold)
      .setInteractive({
        useHandCursor: true,
      });

    const buttonLabel = this.add
      .text(400, 467, "CONTINUAR EXPLORANDO", {
        fontFamily: "Arial, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 3,
      })
      .setOrigin(0.5);

    // ========================================
    // HOVER DO BOTÃO
    // ========================================

    buttonBg.on("pointerover", () => {
      buttonBg.setFillStyle(0x3a9274);

      buttonBg.setStrokeStyle(3, 0xffefbf);

      buttonLabel.setColor("#fff1bf");
    });

    buttonBg.on("pointerout", () => {
      buttonBg.setFillStyle(0x276b58);

      buttonBg.setStrokeStyle(2, C.gold);

      buttonLabel.setColor("#ffffff");
    });

    // ========================================
    // CONTINUAR DEPOIS DO FINAL
    // ========================================

    // ========================================
    // CONTINUAR EXPLORANDO — CLIQUE CORRIGIDO
    // ========================================

    // Remove um controle anterior, caso exista.
    if (this.endingPointerHandler) {
      this.input.off("pointerdown", this.endingPointerHandler);
    }

    this.endingPointerHandler = (pointer) => {
      if (!this.storyEndingOpen) return;

      const { x, y } = ResponsiveMenus.toLocal(this.scene, pointer);

      // Área do botão: centro (400, 467),
      // largura 310 e altura 44.
      if (x >= 245 && x <= 555 && y >= 445 && y <= 489) {
        // Evita processar dois cliques
        // durante a animação de fechamento.
        if (this.endingClosing) return;

        this.endingClosing = true;

        this.input.off("pointerdown", this.endingPointerHandler);

        this.endingPointerHandler = null;

        this.closeStoryEnding();
      }
    };

    this.input.on("pointerdown", this.endingPointerHandler);

    layer.add([buttonBg, buttonLabel]);

    // ========================================
    // CRÉDITOS
    // ========================================

    const credits = this.add
      .text(400, 518, "NOVA AURORA • GERAÇÃO Z | FIM DA HISTÓRIA PRINCIPAL", {
        fontFamily: "Arial, sans-serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#8eb5b1",
        resolution: 3,
      })
      .setOrigin(0.5);

    layer.add(credits);

    // ========================================
    // ANIMAÇÃO DE ENTRADA
    // ========================================

    this.tweens.add({
      targets: layer,
      alpha: 1,
      duration: 900,
      ease: "Sine.easeOut",
    });

    // Pulso suave no emblema.
    this.storyEndingPulse = this.tweens.add({
      targets: emblem,
      alpha: {
        from: 0.75,
        to: 1,
      },
      duration: 1300,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });
  }

  // ==========================================
  // FECHAR A TELA DE ENCERRAMENTO
  // ==========================================

  closeStoryEnding() {
    if (!this.storyEndingOpen) {
      return;
    }

    const layer = this.storyEndingLayer;

    if (!layer) {
      this.storyEndingOpen = false;
      return;
    }

    // Encerra animações.
    if (this.storyEndingPulse) {
      this.storyEndingPulse.stop();
      this.storyEndingPulse = null;
    }

    this.tweens.killTweensOf(layer);

    // ========================================
    // ANIMAÇÃO DE SAÍDA
    // ========================================

    this.tweens.add({
      targets: layer,
      alpha: 0,
      duration: 450,
      ease: "Sine.easeInOut",

      onComplete: () => {
        layer.destroy();

        this.storyEndingLayer = null;

        this.storyEndingOpen = false;

        this.hideInteractionPrompt();

        this.hudHover?.refresh();
      },
    });
  }

  // ==========================================
  // VERIFICAR FINAL SALVO
  // ==========================================

  hasCompletedStory() {
    return (
      this.mission >= 17 &&
      Boolean(this.finalChoice || this.progression?.data?.finalChoice)
    );
  }

  // ==========================================
  // RETOMAR ESCOLHA NÃO CONCLUÍDA
  // ==========================================

  resumeFinalDecision() {
    if (
      this.mission !== 16 ||
      this.finalChoice ||
      this.storyChoiceOpen ||
      this.dialogueOpen
    ) {
      return false;
    }

    this.showFinalChoice();

    return true;
  }

  // ==========================================
  // SALVAR O ENCERRAMENTO
  // ==========================================

  saveStoryCompletion() {
    if (!this.progression) {
      return;
    }

    this.progression.data.mission = Math.max(this.mission, 17);

    if (this.finalChoice) {
      this.progression.data.finalChoice = this.finalChoice;
    }

    this.progression.data.storyCompleted = true;

    this.progression.save();
  }

  // ==========================================
  // CRÉDITOS NARRATIVOS
  // ==========================================

  getStoryCredits() {
    return {
      title: "NOVA AURORA — GERAÇÃO Z: NOVOS CAMINHOS",

      chapters: [
        "O PESO DAS ESCOLHAS",
        "DESCOBRINDO QUEM SOU",
        "O FUTURO QUE CONSTRUÍMOS",
      ],

      characters: [
        "PROTAGONISTA",
        "LUCAS",
        "MARINA",
        "ANA",
        "GABRIEL",
        "SOFIA",
        "DAVI",
        "CLARA",
        "ANDRÉ",
      ],

      message: "O futuro é construído a cada escolha.",
    };
  }

  // ==========================================
  // FIM DA PARTE 6/8
  //
  // PRÓXIMA PARTE:
  // - HUD COMPLETO
  // - INDICADORES DE MISSÕES
  // - EXPERIÊNCIA E DINHEIRO
  // - BOTÕES E HOVERS
  // - PROMPTS DE INTERAÇÃO
  // ==========================================

  // ==========================================
  // NOVA AURORA — PARTE 7/8
  // HUD, HOVERS E INTERAÇÕES VISUAIS
  // ==========================================

  // ==========================================
  // PAINÉIS DO HUD
  // ==========================================

  createHudPanel(x, y, w, h) {
    const g = this.add.graphics();

    this.rect(g, x + 3, y + 4, w, h, C.shadow, 0.55);
    this.rect(g, x, y, w, h, C.border);
    this.rect(g, x + 2, y + 2, w - 4, h - 4, C.panel);
    this.rect(g, x + 2, y + 2, w - 4, 3, C.mint);
    this.rect(g, x + 2, y + h - 5, w - 4, 3, C.navy);

    return g.setScrollFactor(0).setDepth(105);
  }

  // ==========================================
  // CARTÕES SUPERIORES
  // ==========================================

  drawTopCard(x, y, w, h) {
    const g = this.hudGraphics;

    this.rect(g, x, y, w, h, C.card);
    this.rect(g, x, y, w, 2, C.mint);
    this.rect(g, x, y + h - 3, w, 3, C.navy);
  }

  // ==========================================
  // ÍCONES PIXEL ART
  // ==========================================

  drawPixelIcon(type, x, y) {
    const graphic = this.add.graphics();
    const pattern = PIXEL_ICONS[type];

    if (!pattern) return graphic;

    const palette = {
      1: C.mint,
      2: C.gold,
      3: C.navy,
    };

    pattern.forEach((line, py) => {
      for (let px = 0; px < line.length; px++) {
        const color = palette[line[px]];

        if (color === undefined) continue;

        this.rect(graphic, x + px, y + py, 1, 1, color);
      }
    });

    return graphic;
  }

  // ==========================================
  // CONTORNOS DE HOVER
  // ==========================================

  createHoverOutline(
    x,
    y,
    width,
    height,
    { depth = 118, hideWithHud = false, color = C.gold } = {},
  ) {
    const graphic = this.add.graphics();

    graphic.lineStyle(2, color, 1);

    graphic.strokeRect(x + 1, y + 1, width - 2, height - 2);

    const corners = [
      [x + 4, y + 4],
      [x + width - 16, y + 4],
      [x + 4, y + height - 7],
      [x + width - 16, y + height - 7],
    ];

    for (const [cx, cy] of corners) {
      this.rect(graphic, cx, cy, 12, 3, C.mint);
    }

    graphic.setScrollFactor(0).setDepth(depth).setAlpha(0);

    this.hoverEffects.push({
      object: graphic,
      hideWithHud,
    });

    return graphic;
  }

  // ==========================================
  // ANIMAÇÃO DO HOVER
  // ==========================================

  animateHoverOutline(graphic, active) {
    this.tweens.killTweensOf(graphic);

    if (active) {
      graphic.setVisible(true);
    }

    this.tweens.add({
      targets: graphic,
      alpha: active ? 1 : 0,
      duration: 170,
      ease: "Sine.easeOut",
    });
  }

  // ==========================================
  // CARTÕES DO RODAPÉ
  // ==========================================

  createFooterControl({ x, width, key, label, icon }) {
    const card = this.add.container(x, 578);

    const background = this.add
      .rectangle(0, 0, width, 33, C.card)
      .setOrigin(0, 0.5)
      .setStrokeStyle(1, C.border);

    const accent = this.add
      .rectangle(1, -15, width - 2, 3, 0x438e81)
      .setOrigin(0, 0.5);

    const iconGraphic = this.drawPixelIcon(icon, 7, -8);

    const keyWidth = key === "WASD" ? 39 : 21;

    const keyX = 28;

    const keyBg = this.add
      .rectangle(keyX, 0, keyWidth, 23, C.navy)
      .setOrigin(0, 0.5)
      .setStrokeStyle(1, 0x75ada7);

    const keyText = this.add
      .text(keyX + keyWidth / 2, 0, key, {
        fontFamily: "Arial, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#ffe1a3",
        resolution: 3,
      })
      .setOrigin(0.5);

    const labelText = this.add
      .text(keyX + keyWidth + 5, 0, label, {
        fontFamily: "Arial, sans-serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#e7f2ee",
        resolution: 3,
      })
      .setOrigin(0, 0.5);

    const glow = this.add
      .rectangle(0, 0, width - 2, 31, 0x8ee8bd, 0.08)
      .setOrigin(0, 0.5)
      .setStrokeStyle(2, C.gold)
      .setAlpha(0);

    card.add([
      background,
      accent,
      iconGraphic,
      keyBg,
      keyText,
      labelText,
      glow,
    ]);

    this.footerContainer.add(card);

    this.footerCards.push({
      x,
      width,
      key,
      card,
      background,
      accent,
      keyBg,
      keyText,
      labelText,
      glow,
    });
  }

  // ==========================================
  // REGISTRO DOS EFEITOS DE HOVER
  // ==========================================

  registerAllHovers() {
    const available = () =>
      !this.progression?.choiceOpen &&
      !this.worldMap?.visible &&
      !this.storyChoiceOpen &&
      !this.storyEndingOpen;

    // ========================================
    // CARTÕES SUPERIORES
    // ========================================

    const tops = [
      {
        id: "location",
        x: 12,
        y: 9,
        width: 213,
        height: 37,
      },
      {
        id: "clock",
        x: 290,
        y: 9,
        width: 220,
        height: 37,
      },
      {
        id: "stats",
        x: 574,
        y: 9,
        width: 214,
        height: 37,
      },
    ];

    for (const top of tops) {
      const outline = this.createHoverOutline(
        top.x,
        top.y,
        top.width,
        top.height,
      );

      this.hudHover.register({
        ...top,
        priority: 5,
        isEnabled: available,

        onEnter: () => this.animateHoverOutline(outline, true),

        onLeave: () => this.animateHoverOutline(outline, false),
      });
    }

    // ========================================
    // BOTÃO H — MOSTRAR/ESCONDER PAINÉIS
    // ========================================

    this.hudHover.register({
      id: "hud-toggle",
      x: 511,
      y: 11,
      width: 62,
      height: 34,
      priority: 50,
      isEnabled: available,

      onEnter: () => {
        this.hudToggleBg.setFillStyle(0x347568);

        this.hudToggleBg.setStrokeStyle(2, C.gold);

        this.hudToggleText.setColor("#fff3c6");
      },

      onLeave: () => {
        this.updateHudToggleButton();

        this.hudToggleBg.setStrokeStyle(1, C.mint);

        this.hudToggleText.setColor("#ffe2a0");
      },

      onClick: () => this.toggleHudPanels(),
    });

    // ========================================
    // HOVER DO PAINEL DE MISSÕES
    // ========================================

    const missionOutline = this.createHoverOutline(15, 66, 514, 74, {
      hideWithHud: true,
    });

    this.hudHover.register({
      id: "mission",
      x: 15,
      y: 66,
      width: 514,
      height: 74,
      priority: 15,

      isEnabled: () => this.panelsVisible && available() && !this.dialogueOpen,

      onEnter: () => {
        this.animateHoverOutline(missionOutline, true);

        this.missionCategory.setColor("#c3ffe3");

        this.missionChapter.setColor("#ffe1a3");
      },

      onLeave: () => {
        this.animateHoverOutline(missionOutline, false);

        this.missionCategory.setColor("#8ee0bd");

        this.missionChapter.setColor("#90b3be");
      },
    });

    // ========================================
    // HOVER DO PAINEL DE EXPERIÊNCIA
    // ========================================

    const xpOutline = this.createHoverOutline(546, 66, 239, 74, {
      hideWithHud: true,
    });

    this.hudHover.register({
      id: "xp",
      x: 546,
      y: 66,
      width: 239,
      height: 74,
      priority: 15,

      isEnabled: () => this.panelsVisible && available() && !this.dialogueOpen,

      onEnter: () => {
        this.animateHoverOutline(xpOutline, true);

        this.xpTitle.setColor("#baffdf");

        this.xpBarBg.setFillStyle(0x426775);
      },

      onLeave: () => {
        this.animateHoverOutline(xpOutline, false);

        this.xpTitle.setColor("#e9fff6");

        this.xpBarBg.setFillStyle(0x344c58);
      },
    });

    // ========================================
    // HOVER DA CAIXA DE DIÁLOGO
    // ========================================

    const dialogueOutline = this.createHoverOutline(28, 392, 744, 190, {
      depth: 204,
    });

    this.dialogueHoverOutline = dialogueOutline;
    dialogueOutline.setVisible(false);

    this.hudHover.register({
      id: "dialogue",
      x: 28,
      y: 392,
      width: 744,
      height: 190,
      priority: 40,

      isEnabled: () => this.dialogueOpen && available(),

      onEnter: () => {
        // this.animateHoverOutline(dialogueOutline, true);

        this.dialogueBg.setStrokeStyle(2, C.gold);

        this.dialogueAccent.setFillStyle(C.gold);

        this.dialogueTitle.setColor("#fff2c5");

        this.dialogueHint.setColor("#ffe1a3");
      },

      onLeave: () => {
        this.animateHoverOutline(dialogueOutline, false);

        this.dialogueBg.setStrokeStyle(2, 0x75bca6);

        this.dialogueAccent.setFillStyle(0x7cd0ab);

        this.dialogueTitle.setColor("#ffe1a3");

        this.dialogueHint.setColor("#99dbc1");
      },
    });

    // ========================================
    // HOVERS DO RODAPÉ
    // ========================================

    for (const control of this.footerCards) {
      const highlight = (active) => {
        control.background.setFillStyle(active ? C.hover : C.card);

        control.background.setStrokeStyle(1, active ? C.mint : C.border);

        control.accent.setFillStyle(active ? C.gold : 0x438e81);

        control.keyBg.setFillStyle(active ? 0x24576a : C.navy);

        control.keyText.setColor(active ? "#fff5c8" : "#ffe1a3");

        control.labelText.setColor(active ? "#ffffff" : "#e7f2ee");

        this.tweens.killTweensOf(control.glow);

        this.tweens.add({
          targets: control.glow,
          alpha: active ? 0.8 : 0,
          duration: 150,
          ease: "Sine.easeOut",
        });
      };

      this.hudHover.register({
        id: `footer-${control.key}`,
        x: control.x,
        y: 561,
        width: control.width,
        height: 34,
        priority: 20,

        isEnabled: () =>
          this.panelsVisible && available() && !this.dialogueOpen,

        onEnter: () => highlight(true),

        onLeave: () => highlight(false),

        onClick: control.key === "H" ? () => this.toggleHudPanels() : null,
      });
    }
  }

  // ==========================================
  // CRIAÇÃO DO HUD COMPLETO
  // ==========================================

  createHUD() {
    this.hudGraphics = this.add.graphics().setScrollFactor(0).setDepth(100);

    const g = this.hudGraphics;

    // ========================================
    // 1. BARRA SUPERIOR
    // ========================================

    this.rect(g, 0, 0, 800, 55, C.navy);
    this.rect(g, 0, 53, 800, 2, 0x4c9e8b);

    this.drawTopCard(12, 9, 213, 37);
    this.drawTopCard(290, 9, 220, 37);
    this.drawTopCard(574, 9, 214, 37);

    // Indicador de localização.
    g.fillStyle(0x83dfb2);
    g.fillCircle(29, 27, 6);

    g.fillStyle(C.card);
    g.fillCircle(29, 27, 2.5);

    this.locationText = this.uiText(43, 19, "NOVA AURORA", 13, "#ecfff5");

    // Relógio.
    this.clockHUD = this.uiCenter(400, 28, "08:00 • MANHÃ", 14, "#ffe0a0");

    // Nível e dinheiro.
    this.statsHUD = this.uiCenter(681, 28, "NÍVEL 1 • R$ 0", 13, "#f5fff8");

    // ========================================
    // 2. BOTÃO H
    // ========================================

    this.hudToggleBg = this.add
      .rectangle(542, 28, 62, 34, 0x234b58)
      .setStrokeStyle(1, C.mint)
      .setScrollFactor(0)
      .setDepth(120);

    this.hudToggleText = this.uiCenter(542, 28, "H  −", 12, "#ffe2a0").setDepth(
      121,
    );

    // ========================================
    // 3. PAINEL DE MISSÕES
    // ========================================

    this.missionPanel = this.createHudPanel(15, 66, 514, 74);

    this.missionCategory = this.uiText(29, 77, "MISSÃO ATUAL", 10, "#8ee0bd");

    this.missionStatus = this.uiText(
      513,
      77,
      "ETAPA 1 DE 7",
      10,
      "#f5d999",
    ).setOrigin(1, 0);

    this.missionBodyText = this.uiText(29, 99, "", 14, "#ffffff", {
      fontStyle: "normal",
      wordWrap: {
        width: 475,
      },
    });

    this.missionChapter = this.uiText(29, 123, "SUA JORNADA", 9, "#90b3be");

    // ========================================
    // 4. EXPERIÊNCIA
    // ========================================

    this.xpPanel = this.createHudPanel(546, 66, 239, 74);

    this.xpTitle = this.uiText(560, 78, "EXPERIÊNCIA", 11, "#e9fff6");

    this.xpPercent = this.uiText(770, 78, "0%", 11, "#ffe0a0").setOrigin(1, 0);

    this.xpBarBg = this.add
      .rectangle(560, 105, 210, 11, 0x344c58)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(111);

    this.xpBar = this.add
      .rectangle(560, 105, 0, 11, 0x61d6a2)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(112);

    this.xpNumbers = this.uiCenter(665, 127, "0 / 100 XP", 10, "#b8d6da");

    // ========================================
    // 5. PROMPT DE INTERAÇÃO PREMIUM
    // ========================================

    this.interactionPromptShadow = this.add
      .rectangle(404, 356, 220, 48, 0x000000, 0.28)
      .setScrollFactor(0)
      .setDepth(129)
      .setVisible(false);

    this.interactionPromptBg = this.add
      .rectangle(400, 352, 220, 44, 0x102f3b)
      .setStrokeStyle(2, 0x80d8b0)
      .setScrollFactor(0)
      .setDepth(130)
      .setVisible(false);

    this.interactionPromptAccent = this.add
      .rectangle(400, 332, 214, 3, 0xffd68a)
      .setScrollFactor(0)
      .setDepth(131)
      .setVisible(false);

    this.interactionPrompt = this.uiCenter(400, 352, "", 13, "#f7fbf8")
      .setDepth(132)
      .setVisible(false);

    // Tecla E destacada.
    this.interactionKeyBg = this.add
      .rectangle(0, 352, 32, 28, 0x274f5b)
      .setStrokeStyle(2, 0xffd68a)
      .setScrollFactor(0)
      .setDepth(133)
      .setVisible(false);

    this.interactionKeyText = this.uiCenter(0, 352, "E", 14, "#ffe5a3")
      .setDepth(134)
      .setVisible(false);

    // ========================================
    // 6. RODAPÉ
    // ========================================

    this.footerContainer = this.add
      .container(0, 0)
      .setScrollFactor(0)
      .setDepth(110);

    const footerBackground = this.add.rectangle(
      400,
      578,
      800,
      44,
      C.navy,
      0.98,
    );

    const footerLine = this.add.rectangle(400, 557, 800, 2, C.mint);

    this.footerContainer.add([footerBackground, footerLine]);

    const controls = [
      {
        x: 5,
        width: 121,
        key: "WASD",
        label: "MOVER",
        icon: "move",
      },
      {
        x: 132,
        width: 128,
        key: "E",
        label: "INTERAGIR",
        icon: "interact",
      },
      {
        x: 266,
        width: 148,
        key: "I",
        label: "PERSONAGEM",
        icon: "person",
      },
      {
        x: 420,
        width: 120,
        key: "J",
        label: "MISSÕES",
        icon: "missions",
      },
      {
        x: 546,
        width: 104,
        key: "N",
        label: "MAPA",
        icon: "map",
      },
      {
        x: 656,
        width: 139,
        key: "H",
        label: "PAINÉIS",
        icon: "hud",
      },
    ];

    for (const control of controls) {
      this.createFooterControl(control);
    }

    // Elementos controlados pela tecla H.
    this.registerHudPanel(
      this.missionPanel,
      this.missionCategory,
      this.missionStatus,
      this.missionBodyText,
      this.missionChapter,
      this.xpPanel,
      this.xpTitle,
      this.xpPercent,
      this.xpBarBg,
      this.xpBar,
      this.xpNumbers,
      this.footerContainer,
    );

    // ========================================
    // 7. CAIXA DE DIÁLOGO
    // ========================================

    this.dialogueBg = this.add
      .rectangle(400, 487, 744, 190, 0x102d3d)
      .setStrokeStyle(2, 0x75bca6)
      .setScrollFactor(0)
      .setDepth(200)
      .setVisible(false);

    this.dialogueAccent = this.add
      .rectangle(400, 394, 740, 4, 0x7cd0ab)
      .setScrollFactor(0)
      .setDepth(201)
      .setVisible(false);

    this.dialogueTitle = this.uiText(49, 410, "", 17, "#ffe1a3")
      .setDepth(202)
      .setVisible(false);

    this.dialoguePageCounter = this.uiText(748, 412, "1 / 1", 11, "#a9cbbf")
      .setOrigin(1, 0)
      .setDepth(202)
      .setVisible(false);

    this.dialogueText = this.uiText(49, 451, "", 16, "#f4faf8", {
      fontStyle: "normal",
      wordWrap: {
        width: 690,
      },
      lineSpacing: 7,
    })
      .setDepth(202)
      .setVisible(false);

    this.dialogueHint = this.uiText(746, 564, "E  CONTINUAR", 11, "#99dbc1")
      .setOrigin(1, 0.5)
      .setDepth(203)
      .setVisible(false);
  }

  // ==========================================
  // HUD — CAPÍTULOS E MISSÕES
  // ==========================================

  updateMissionHUD() {
    if (!this.missionBodyText) {
      return;
    }

    const mission = Phaser.Math.Clamp(this.mission, 0, MISSIONS.length - 1);

    const description = MISSIONS[mission] || "Explore Nova Aurora.";

    // ========================================
    // CAMPANHA CONCLUÍDA
    // ========================================

    if (mission >= 17) {
      this.missionCategory.setText("HISTÓRIA PRINCIPAL");

      this.missionStatus.setText("CONCLUÍDA");

      this.missionStatus.setColor("#84e0af");

      this.missionChapter.setText("NOVA AURORA • SUA JORNADA CONTINUA");
    }

    // ========================================
    // CAPÍTULO 3
    // ========================================
    else if (mission >= 12) {
      this.missionCategory.setText("CAPÍTULO 3 • O FUTURO QUE CONSTRUÍMOS");

      this.missionStatus.setText(`ETAPA ${mission - 11} DE 5`);

      this.missionStatus.setColor("#f5d999");

      this.missionChapter.setText("UM PROJETO PARA NOVA AURORA");
    }

    // ========================================
    // TRANSIÇÃO PARA O CAPÍTULO 3
    // ========================================
    else if (mission === 11) {
      this.missionCategory.setText("CAPÍTULO 3 • NOVO DESAFIO");

      this.missionStatus.setText("INÍCIO");

      this.missionStatus.setColor("#f5d999");

      this.missionChapter.setText("DO APRENDIZADO À PRÁTICA");
    }

    // ========================================
    // CAPÍTULO 2
    // ========================================
    else if (mission >= 7) {
      this.missionCategory.setText("CAPÍTULO 2 • DESCOBRINDO QUEM SOU");

      this.missionStatus.setText(`ETAPA ${mission - 6} DE 5`);

      this.missionStatus.setColor("#f5d999");

      this.missionChapter.setText("EXPLORAR • APRENDER • DESCOBRIR");
    }

    // ========================================
    // TRANSIÇÃO PARA O CAPÍTULO 2
    // ========================================
    else if (mission === 6) {
      this.missionCategory.setText("CAPÍTULO 1 • O PESO DAS ESCOLHAS");

      this.missionStatus.setText("CONCLUÍDO");

      this.missionStatus.setColor("#84e0af");

      this.missionChapter.setText("UMA NOVA OPORTUNIDADE ESPERA POR VOCÊ");
    }

    // ========================================
    // CAPÍTULO 1
    // ========================================
    else {
      this.missionCategory.setText("CAPÍTULO 1 • O PESO DAS ESCOLHAS");

      this.missionStatus.setText(`ETAPA ${mission + 1} DE 6`);

      this.missionStatus.setColor("#f5d999");

      this.missionChapter.setText("TODO CAMINHO COMEÇA COM UM PASSO");
    }

    this.missionBodyText.setText(description);
  }

  // ==========================================
  // ATUALIZAÇÃO DOS DADOS DO HUD
  // ==========================================

  refreshHUD() {
    if (!this.progression || !this.worldLife) {
      return;
    }

    const d = this.progression.data;

    const required = Math.max(1, (d.level || 1) * 100);

    const xp = Number(d.xp) || 0;

    const ratio = Phaser.Math.Clamp(xp / required, 0, 1);

    // ========================================
    // RELÓGIO
    // ========================================

    this.clockHUD.setText(
      `${this.worldLife.getTimeString()} • ${this.worldLife.getPeriod()}`,
    );

    // ========================================
    // NÍVEL E DINHEIRO
    // ========================================

    this.statsHUD.setText(`NÍVEL ${d.level || 1} • R$ ${d.money || 0}`);

    // ========================================
    // BARRA DE EXPERIÊNCIA
    // ========================================

    this.xpNumbers.setText(`${xp} / ${required} XP`);

    this.xpPercent.setText(`${Math.round(ratio * 100)}%`);

    const targetWidth = 210 * ratio;

    if (
      this.lastXpWidth === undefined ||
      Math.abs(targetWidth - this.lastXpWidth) > 0.5
    ) {
      this.lastXpWidth = targetWidth;

      this.tweens.killTweensOf(this.xpBar);

      this.tweens.add({
        targets: this.xpBar,
        width: targetWidth,
        duration: 350,
        ease: "Sine.easeOut",
      });
    }

    // ========================================
    // LOCALIZAÇÃO
    // ========================================

    if (!this.interior) {
      const district = this.expansion.getDistrict(
        this.worldPlayer.x,
        this.worldPlayer.y,
      );

      if (this.locationText.text !== district) {
        this.locationText.setText(district);
      }
    }
  }

  // ==========================================
  // NOMES DAS INTERAÇÕES
  // ==========================================

  getInteractionLabel(item) {
    if (!item) return "";

    if (item.type === "door") {
      const building = this.getBuilding(item.id);

      return `E  ENTRAR • ${building?.name || "PRÉDIO"}`;
    }

    if (item.type === "expansion-npc") {
      const person = this.expansion.getPerson(item.id);

      return `E  CONVERSAR • ${person?.name || "MORADOR"}`;
    }

    if (item.id?.startsWith("walker-")) {
      const walker = this.worldLife?.getWalkerDialogue(item.id);

      return `E  CONVERSAR • ${walker?.name || "MORADOR"}`;
    }

    const names = {
      lucas: "LUCAS",
      ana: "ANA",
      attendant: "ATENDENTE",
      computer: "COMPUTADOR",
      homeComputer: "COMPUTADOR",
      marketInfo: "MERCADO",
      cafeInfo: "CAFÉ",
      expansionInfo: "ATENDENTE",
      exit: "SAÍDA",
    };

    return `E  INTERAGIR • ${names[item.id] || "OBJETO"}`;
  }

  // ==========================================
  // PROMPT PREMIUM DE INTERAÇÃO
  // ==========================================

  updateInteractionPrompt(label) {
    const raw = String(label || "").trim();

    const description = raw.replace(/^E\s+/, "").replace(/\s{2,}/g, " ");

    this.interactionPrompt.setText(description);

    // Ajusta o tamanho da fonte quando o texto for maior.
    this.interactionPrompt.setFontSize(description.length > 28 ? 12 : 13);

    const keyWidth = 32;
    const gap = 12;
    const paddingLeft = 18;
    const paddingRight = 18;

    const width = Phaser.Math.Clamp(
      this.interactionPrompt.width +
        keyWidth +
        gap +
        paddingLeft +
        paddingRight,
      190,
      520,
    );

    const centerX = 400;
    const centerY = 352;
    const left = centerX - width / 2;

    // Sombra.
    this.interactionPromptShadow
      .setSize(width + 8, 48)
      .setPosition(centerX + 4, centerY + 4)
      .setVisible(true);

    // Placa principal.
    this.interactionPromptBg
      .setSize(width, 44)
      .setPosition(centerX, centerY)
      .setVisible(true);

    // Linha/acento superior.
    this.interactionPromptAccent
      .setSize(width - 8, 3)
      .setPosition(centerX, centerY - 20)
      .setVisible(true);

    // Tecla E.
    const keyX = left + paddingLeft + keyWidth / 2;

    this.interactionKeyBg.setPosition(keyX, centerY).setVisible(true);

    this.interactionKeyText.setPosition(keyX, centerY).setVisible(true);

    // Texto.
    const textLeft = left + paddingLeft + keyWidth + gap;
    const textRight = centerX + width / 2 - paddingRight;

    this.interactionPrompt
      .setPosition((textLeft + textRight) / 2, centerY)
      .setVisible(true);
  }

  // ==========================================
  // ESCONDER PROMPT DE INTERAÇÃO
  // ==========================================

  hideInteractionPrompt() {
    this.interactionPromptShadow?.setVisible(false);
    this.interactionPromptBg?.setVisible(false);
    this.interactionPromptAccent?.setVisible(false);
    this.interactionPrompt?.setVisible(false);
    this.interactionKeyBg?.setVisible(false);
    this.interactionKeyText?.setVisible(false);
  }

  // ==========================================
  // FIM DA PARTE 7/8
  //
  // PRÓXIMA PARTE:
  // - MOVIMENTAÇÃO DO PERSONAGEM
  // - COLISÕES
  // - ATUALIZAÇÃO DO JOGO
  // - CONTROLE DOS DIÁLOGOS
  // - MAPA E INTERIORES
  // - VALIDAÇÃO DAS TRANSIÇÕES
  // - ENCERRAMENTO DA CLASSE
  // ==========================================

  // ==========================================
  // NOVA AURORA — PARTE 8/8
  // MOVIMENTAÇÃO, COLISÕES E LOOP PRINCIPAL
  // ==========================================

  // ==========================================
  // COLISÕES E LIMITES DO MUNDO
  // ==========================================

  canMoveWorld(x, y) {
    // Dimensões do personagem em relação
    // ao ponto de origem próximo aos pés.

    const leftMargin = 17;
    const rightMargin = 17;
    const topMargin = 60;
    const bottomMargin = 12;

    // Impede coordenadas inválidas.
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return false;
    }

    // ========================================
    // LIMITES EXTERNOS DA CIDADE
    // ========================================

    if (
      x < leftMargin ||
      x > this.worldWidth - rightMargin ||
      y < topMargin ||
      y > this.worldHeight - bottomMargin
    ) {
      return false;
    }

    // ========================================
    // COLISÕES COM CONSTRUÇÕES
    // ========================================

    const radius = 10;

    return !this.obstacles.some((obstacle) => {
      return (
        x + radius > obstacle.x &&
        x - radius < obstacle.x + obstacle.w &&
        y + radius > obstacle.y &&
        y - radius < obstacle.y + obstacle.h
      );
    });
  }

  // ==========================================
  // MOVIMENTAÇÃO POR AMBIENTE
  // ==========================================

  canMove(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return false;
    }

    // ========================================
    // INTERIORES
    // ========================================

    if (this.interior) {
      return x >= 120 && x <= 680 && y >= 205 && y <= 505;
    }

    // ========================================
    // MUNDO EXTERIOR
    // ========================================

    return this.canMoveWorld(x, y);
  }

  // ==========================================
  // LOCALIZAR INTERAÇÃO MAIS PRÓXIMA
  // ==========================================

  findNearestInteraction() {
    if (!this.player) {
      return null;
    }

    const interactions = this.interior
      ? this.roomInteractions
      : this.worldInteractions;

    if (!interactions?.length) {
      return null;
    }

    let nearest = null;
    let bestDistance = Infinity;

    for (const item of interactions) {
      if (!item) continue;

      const distance = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        item.x,
        item.y,
      );

      if (distance < item.radius && distance < bestDistance) {
        nearest = item;
        bestDistance = distance;
      }
    }

    return nearest;
  }

  // ==========================================
  // PARAR A MOVIMENTAÇÃO
  // ==========================================

  stopPlayerMovement(delta) {
    if (!this.player) {
      return;
    }

    this.player.setMovement(0, 0, delta);
  }

  // ==========================================
  // ATUALIZAR SISTEMAS GERAIS
  // ==========================================

  updateGameSystems(delta) {
    // Mantém os habitantes e o ciclo
    // de dia e noite funcionando.

    this.worldLife?.update(delta);

    // Atualiza relógio, nível e XP.
    this.refreshHUD();

    // Anima o texto dos diálogos.
    this.updateDialogue(delta);

    // Atualiza efeitos de hover.
    this.hudHover?.refresh();
  }

  // ==========================================
  // CONTROLE DO MAPA
  // ==========================================

  handleWorldMap(newMapPressed, escPressed, delta) {
    if (!this.worldMap) {
      return false;
    }

    // ========================================
    // MAPA JÁ ABERTO
    // ========================================

    if (this.worldMap.visible) {
      if (newMapPressed || escPressed) {
        this.worldMap.close();
      } else {
        this.worldMap.update();
      }

      this.stopPlayerMovement(delta);
      this.hideInteractionPrompt();

      return true;
    }

    // ========================================
    // IMPEDIR ABERTURA DURANTE EVENTOS
    // ========================================

    if (
      this.dialogueOpen ||
      this.progression?.choiceOpen ||
      this.isStoryInteractionBlocked() ||
      this.storyTransitionActive ||
      this.rpgUI?.visible
    ) {
      return false;
    }

    // ========================================
    // ABRIR O MAPA
    // ========================================

    if (newMapPressed) {
      this.worldMap.open();

      if (this.worldMap.visible) {
        this.hudHover?.refresh();

        this.stopPlayerMovement(delta);
        this.hideInteractionPrompt();

        return true;
      }
    }

    return false;
  }

  // ==========================================
  // MOVIMENTAÇÃO PELO TECLADO
  // ==========================================

  getMovementDirection() {
    let dx = 0;
    let dy = 0;

    // ======================================
    // MOVIMENTO PELO TECLADO
    // ======================================

    if (this.cursors.left.isDown || this.keys.left.isDown) {
      dx -= 1;
    }

    if (this.cursors.right.isDown || this.keys.right.isDown) {
      dx += 1;
    }

    if (this.cursors.up.isDown || this.keys.up.isDown) {
      dy -= 1;
    }

    if (this.cursors.down.isDown || this.keys.down.isDown) {
      dy += 1;
    }

    // ======================================
    // MOVIMENTO TOUCHSCREEN
    // ======================================

    if (this.mobileControls) {
      const mobile = this.mobileControls.getMovementDirection();

      dx += mobile.dx;
      dy += mobile.dy;
    }

    // ======================================
    // NORMALIZAÇÃO DA VELOCIDADE
    // ======================================

    // Evita que o personagem fique mais rápido
    // quando movimentado na diagonal.

    dx = Math.max(-1, Math.min(1, dx));
    dy = Math.max(-1, Math.min(1, dy));

    const length = Math.hypot(dx, dy);

    if (length > 0) {
      dx /= length;
      dy /= length;
    }

    return { dx, dy };
  }

  // ==========================================
  // APLICAR MOVIMENTAÇÃO E COLISÕES
  // ==========================================

  movePlayer(dx, dy, delta) {
    if (!this.player) {
      return;
    }

    const step = (this.speed * Math.min(delta, 50)) / 1000;

    const nextX = this.player.x + dx * step;

    const nextY = this.player.y + dy * step;

    let movedX = false;
    let movedY = false;

    // ========================================
    // COLISÃO HORIZONTAL
    // ========================================

    if (dx !== 0 && this.canMove(nextX, this.player.y)) {
      this.player.x = nextX;
      movedX = true;
    }

    // ========================================
    // COLISÃO VERTICAL
    // ========================================

    if (dy !== 0 && this.canMove(this.player.x, nextY)) {
      this.player.y = nextY;
      movedY = true;
    }

    // ========================================
    // ANIMAÇÃO DO PERSONAGEM
    // ========================================

    this.player.setMovement(movedX ? dx : 0, movedY ? dy : 0, delta);
  }

  // ==========================================
  // PROCESSAR INTERAÇÃO COM O CENÁRIO
  // ==========================================

  handleNearbyInteraction(pressed) {
    const nearest = this.findNearestInteraction();

    if (!nearest) {
      this.hideInteractionPrompt();
      return;
    }

    // ========================================
    // MOSTRAR PROMPT PREMIUM
    // ========================================

    this.updateInteractionPrompt(this.getInteractionLabel(nearest));

    if (!pressed) {
      return;
    }

    // ========================================
    // ATIVAR INTERAÇÃO
    // ========================================

    this.hideInteractionPrompt();

    // Dentro de um estabelecimento.
    if (this.interior) {
      this.interactRoom(nearest);
      return;
    }

    // Fora dos estabelecimentos.
    this.interactWorld(nearest);
  }

  // ==========================================
  // LOOP PRINCIPAL DO JOGO
  // ==========================================

  update(time, delta) {
    // ========================================
    // PAUSAR DURANTE A PERSONALIZAÇÃO
    // ========================================

    if (this.characterCreator?.visible) {
      this.stopPlayerMovement(delta);
      this.hideInteractionPrompt();
      return;
    }

    // ========================================
    // 1. SISTEMAS GERAIS
    // ========================================

    this.updateGameSystems(delta);

    if (!this.player) {
      return;
    }

    // ========================================
    // 2. LEITURA DAS TECLAS
    // ========================================

    const newMapPressed = Phaser.Input.Keyboard.JustDown(this.keys.newMap);

    const escPressed = Phaser.Input.Keyboard.JustDown(this.keys.esc);

    const interactPressed = Phaser.Input.Keyboard.JustDown(this.keys.interact);

    const spacePressed = Phaser.Input.Keyboard.JustDown(this.keys.space);

    const pressed = interactPressed || spacePressed;

    // ========================================
    // 3. ESCOLHA FINAL E EPÍLOGO
    // ========================================

    if (this.isStoryInteractionBlocked()) {
      this.stopPlayerMovement(delta);
      this.hideInteractionPrompt();
      return;
    }

    // ========================================
    // 4. MAPA DA CIDADE
    // ========================================

    if (this.handleWorldMap(newMapPressed, escPressed, delta)) {
      return;
    }

    // ========================================
    // 5. MENUS DE PERSONAGEM E MISSÕES
    // ========================================

    if (this.rpgUI?.update()) {
      this.stopPlayerMovement(delta);
      this.hideInteractionPrompt();
      return;
    }

    // ========================================
    // 6. ESCOLHAS DA PROGRESSÃO
    // ========================================

    if (this.progression?.choiceOpen) {
      this.stopPlayerMovement(delta);
      this.hideInteractionPrompt();
      return;
    }

    // ========================================
    // 7. DIÁLOGOS
    // ========================================

    if (this.dialogueOpen) {
      if (pressed) {
        this.advanceDialogue();
      }

      // ESC não pula cenas importantes
      // da história. Permite revelar
      // a página atual do diálogo.
      else if (escPressed) {
        if (this.dialogueReveal < this.dialogueFullText.length) {
          this.dialogueReveal = this.dialogueFullText.length;

          this.dialogueText.setText(this.dialogueFullText);

          this.dialogueHint.setText(
            this.dialoguePageIndex < this.dialoguePages.length - 1
              ? "E  PRÓXIMA PÁGINA"
              : "E  CONTINUAR",
          );
        }
      }

      this.stopPlayerMovement(delta);
      this.hideInteractionPrompt();

      return;
    }

    // ========================================
    // 8. SEGURANÇA DAS TRANSIÇÕES
    // ========================================

    if (this.storyTransitionActive) {
      this.stopPlayerMovement(delta);
      this.hideInteractionPrompt();
      return;
    }

    // ========================================
    // 9. RETOMADA DA DECISÃO FINAL
    // ========================================

    if (this.mission === 16 && !this.finalChoice) {
      if (this.resumeFinalDecision()) {
        this.stopPlayerMovement(delta);
        this.hideInteractionPrompt();
        return;
      }
    }

    // ========================================
    // 10. SAIR DOS INTERIORES
    // ========================================

    if (escPressed && this.interior) {
      this.exitBuilding();
      this.hideInteractionPrompt();
      return;
    }

    // ========================================
    // 11. MOVIMENTAÇÃO
    // ========================================

    const { dx, dy } = this.getMovementDirection();

    this.movePlayer(dx, dy, delta);

    // ========================================
    // 12. INTERAÇÕES
    // ========================================

    this.handleNearbyInteraction(pressed);
  }
}
