import { Suite, Experience, Restaurant, SpaTreatment, MapHotspot, VirtualTourSpot, GalleryImage, Cabana, CurrencyConfig } from '../types';

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', rateToUSD: 1, label: 'USD ($)' },
  { code: 'EUR', symbol: '€', rateToUSD: 0.92, label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', rateToUSD: 0.78, label: 'GBP (£)' },
  { code: 'BRL', symbol: 'R$', rateToUSD: 5.60, label: 'BRL (R$)' },
  { code: 'AED', symbol: 'AED ', rateToUSD: 3.67, label: 'AED' },
];

export const RESORT_STATS = [
  { value: '45', label: 'Vilas & Suítes Exclusivas', description: 'Todas com piscina de borda infinita privativa' },
  { value: '1.200m', label: 'Praia Privativa Preservada', description: 'Areia fina e águas cristalinas protegidas por recifes' },
  { value: '3★', label: 'Estrelas Michelin Reunidas', description: 'Experiências gastronômicas autorais e adega premiada' },
  { value: '100%', label: 'Sustentabilidade Neutra em Carbono', description: 'Arquitetura bioclimática e energia solar integrada' },
];

export const SUITES_DATA: Suite[] = [
  {
    id: 'aurelia-presidential-villa',
    name: 'Aurelia Royal Sanctuary Villa',
    category: 'presidential',
    tagline: 'O Ápice da Exclusividade Marítima',
    description: 'Com 680m² de luxo refinado sobre as falésias, esta vila oferece heliponto privativo, praia exclusiva acessível por elevador de cristal, piscina de borda infinita com borda de quartzo e serviço de mordomo dedicado 24h.',
    areaSqm: 680,
    maxGuests: 8,
    bedType: '4 Suítes Master King com Lençóis de Seda Egípcia 1200 Fios',
    pricePerNight: 8500,
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
    ],
    amenities: ['Mordomo Particular 24h', 'Piscina Infinita Aquecida (18m)', 'Elevador de Cristal para a Praia', 'Chef Exclusivo na Vila', 'Adega Climatizada para 120 Rótulos', 'Spa de Hidromassagem em Quarzito'],
    features: ['Vista 360° para o Oceano', 'Cinema ao Ar Livre Privativo', 'Transfer de Helicóptero Incluído', 'Sistema de Som Bang & Olufsen'],
    highlight: 'Acomodação mais prestigiada do resort com praia e heliponto exclusivos.'
  },
  {
    id: 'cliffside-ocean-pavilion',
    name: 'Cliffside Ocean Sanctuary',
    category: 'cliffside',
    tagline: 'Arquitetura Integrada ao Pôr do Sol',
    description: 'Suspensa dramaticamente sobre as falésias vulcânicas, esta vila abraça a brisa do oceano com paredes de vidro retráteis de piso ao teto, piscina privativa com fundo transparente e fogueira ao ar livre.',
    areaSqm: 320,
    maxGuests: 4,
    bedType: '2 Suítes King de Casal + Closet Duplo',
    pricePerNight: 4200,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
    ],
    amenities: ['Piscina Privativa com Fundo Transparente', 'Fire Pit no Terraço', 'Mordomo Dedicado', 'Chuveiro Externo sob as Estrelas', 'Café da Manhã Flutuante Gratuito', 'Produtos Diptyque Paris'],
    features: ['Terraço de Madeira Teca', 'Telescópio Astronômico Profissional', 'Bar de Mixologia Privativo'],
    highlight: 'Ideal para amantes de pôr do sol inesquecíveis e tranquilidade absoluta.'
  },
  {
    id: 'overwater-lagoon-villa',
    name: 'Azure Overwater Haven',
    category: 'overwater',
    tagline: 'Sinfonia sobre as Águas Cristalinas',
    description: 'Construída sobre a lagoa de águas turquesas, esta vila suspensa apresenta piso de vidro sobre o coral, acesso direto ao oceano para mergulho e rede suspensa sobre o mar.',
    areaSqm: 240,
    maxGuests: 3,
    bedType: '1 King Bed + Lounge Conversível',
    pricePerNight: 3100,
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=85',
    ],
    amenities: ['Acesso Direto à Lagoa de Coral', 'Piso de Vidro Observatório', 'Rede Suspensa sobre a Água', 'Equipamento Profissional de Snorkel', 'Banheira Esculpida em Pedra Vulcânica', 'Serviço de Chá de Ervas Orgânicas'],
    features: ['Deck Privativo de Salto', 'Caiaques Transparentes e SUPs Exclusivos', 'Aromaterapia Personalizada'],
    highlight: 'Experiência única de imersão marinha com conforto inigualável.'
  },
  {
    id: 'beachfront-coral-suite',
    name: 'Sabbia Beachfront Villa',
    category: 'beachfront',
    tagline: 'Pés na Areia com Elegância Absoluta',
    description: 'Rodeada por coqueiros e a poucos passos da areia branca privativa. Conta com jardim tropical exclusivo, piscina aquecida de pedra Hijau e cabana privativa na praia.',
    areaSqm: 290,
    maxGuests: 4,
    bedType: '2 King Beds com Vista Jardim e Mar',
    pricePerNight: 3600,
    images: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85',
    ],
    amenities: ['Jardim Tropical Privativo', 'Cabana Reservada na Praia', 'Piscina de Pedra Hijau', 'Chuveiro Duplo na Natureza', 'Serviço de Sommelier de Águas e Vinhos', 'Serviço de Mordomo'],
    features: ['Caminho Privativo Direto para o Mar', 'Jantar Romântico Pé na Areia Incluído (1x)'],
    highlight: 'A escolha perfeita para quem prioriza facilidade de acesso à praia e privacidade.'
  },
  {
    id: 'horizon-cliff-suite',
    name: 'Celeste Horizon Penthouse',
    category: 'cliffside',
    tagline: 'Panoramas Infinitos do Horizonte',
    description: 'Localizada no ponto mais alto do resort, combinando linhas arquitetônicas minimalistas, mármore Calacatta e uma varanda suspensa com hidromassagem panorâmica.',
    areaSqm: 210,
    maxGuests: 2,
    bedType: '1 Emperor King Bed',
    pricePerNight: 2800,
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=85',
    ],
    amenities: ['Hidromassagem Panorâmica Suspensa', 'Menu de Travesseiros Orgânicos', 'Som Surround Dolby Atmos', 'Espresso Bar Artesanal', 'Lareira a Bioetanol'],
    features: ['Automação Residencial por Tablet', 'Champagne Dom Pérignon de Boas-Vindas'],
    highlight: 'Santuário de tranquilidade com as melhores vistas da costa.'
  },
  {
    id: 'royal-overwater-bungalow',
    name: 'Aurelia Overwater Suite Royal',
    category: 'overwater',
    tagline: 'Palácio Flutuante sobre o Mar',
    description: 'Uma expansiva vila sobre a água com dois pavimentos, suíte principal no andar superior, sala de estar em plano aberto e jacuzzi de hidroterapia com cromoterapia.',
    areaSqm: 380,
    maxGuests: 5,
    bedType: '2 Suítes King + 1 Cama Queen Auxiliar',
    pricePerNight: 5100,
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
    ],
    amenities: ['Jacuzzi de Cromoterapia', 'Piscina de Borda Infinita Suspensa', 'Escada Retrátil para o Mar', 'Mordomo Pessoal Dedicado', 'Tratamento de Spa na Vila'],
    features: ['Cozinha Gourmet para Chef Convidado', 'Iate Privativo para Transfer da Marina'],
    highlight: 'Combinação perfeita de espaço majestoso e imersão na natureza marinha.'
  }
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 'private-yacht-sunset',
    title: 'Navegação de Luxo ao Pôr do Sol',
    category: 'romance',
    subtitle: 'Iate Privativo Sunseeker 68ft com Chef e Sommelier',
    description: 'Embarque em uma jornada exclusiva pelas enseadas secretas ao redor do resort. Desfrute de degustação de caviar, champagne vintage e frutos do mar preparados na hora pelo chef.',
    duration: '4 Horas',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=85',
    included: ['Iate Sunseeker de 68 pés', 'Chef e Sommelier a bordo', 'Menu degustação com Caviar Beluga', 'Fotógrafo profissional sob demanda'],
    location: 'Marina Privativa Aurelia'
  },
  {
    id: 'helicopter-coastal-tour',
    title: 'Voo Panorâmico de Helicóptero',
    category: 'adventure',
    subtitle: 'Aterrissagem em Ilha Deserta com Almoço Exclusivo',
    description: 'Sobrevoe as falésias dramáticas e recifes de coral a bordo de nosso helicóptero Airbus H130. Faça uma parada em um atol deserto para um almoço particular servido na praia.',
    duration: '2,5 Horas',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=85',
    included: ['Voo em Airbus H130 com ar-condicionado', 'Almoço privado com Dom Pérignon', 'Equipamento de praia luxuoso', 'Piloto e guia bilíngue'],
    location: 'Heliponto Aurelia Sanctuary'
  },
  {
    id: 'caves-gourmet-dining',
    title: 'Jantar Privativo na Gruta Marítima',
    category: 'gastronomy',
    subtitle: 'Experiência Culinária de 7 Etapas por Candelabros',
    description: 'Uma gruta natural esculpida pelo mar há milhares de anos é transformada no seu restaurante privativo iluminado por centenas de velas, acompanhado pelo som suave das ondas.',
    duration: '3 Horas',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85',
    included: ['Menu autoral de 7 tempos', 'Harmonização de vinhos de safra', 'Música de harpa ou violino ao vivo', 'Decoração floral personalizada'],
    location: 'Gruta das Estrelas'
  },
  {
    id: 'biomimetic-spa-journey',
    title: 'Ritual Holístico de Regeneração Marinha',
    category: 'wellness',
    subtitle: 'Spa nas Falésias com Extratos de Pérolas e Algas Raras',
    description: 'Inicie com hidromassagem mineral de água do mar aquecida, seguida por esfoliação com pó de pérolas negras e massagem biomimética com óleos essenciais orgânicos.',
    duration: '3,5 Horas',
    price: 950,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
    included: ['Esfoliação de Pérola Negra', 'Massagem de Pedras Vulcânicas Aquecidas', 'Infusão de Colágeno Marinho', 'Acesso Privativo ao Circuito Térmico'],
    location: 'Aurelia Spa & Sanctuary'
  },
  {
    id: 'coral-reef-expedition',
    title: 'Expedição Biológica e Mergulho Noturno',
    category: 'adventure',
    subtitle: 'Com Biólogo Marinho Residente e Luzes Fluorescentes',
    description: 'Descubra a vida marinha secreta do recife de coral sob o luar. Acompanhado por um biólogo especialista e equipado com luzes ultravioleta para observar a bioluminescência coralina.',
    duration: '2 Horas',
    price: 750,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85',
    included: ['Guia Biólogo Marinho Privativo', 'Equipamento de mergulho aquecido', 'Câmeras subaquáticas 4K', 'Coquetel pós-mergulho'],
    location: 'Atol do Recife Aurelia'
  },
  {
    id: 'wine-masterclass-vault',
    title: 'Degustação Rara na Adega das Falésias',
    category: 'gastronomy',
    subtitle: 'Vinhos de Safras Centenárias Guiados pelo Master Sommelier',
    description: 'Visite nossa adega subterrânea climatizada com mais de 3.500 rótulos mundiais. Deguste rótulos raros como Bordeaux Grand Cru e vinhos locais envelhecidos sob o mar.',
    duration: '2 Horas',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85',
    included: ['6 Rótulos Vintage Selecionados', 'Tábua de Queijos e Trufas Artesanais', 'Livro de Notas de Degustação em Couro', 'Presente Sommelier Exclusivo'],
    location: 'Celeste Wine Vault'
  }
];

export const RESTAURANTS_DATA: Restaurant[] = [
  {
    id: 'letoile-mediterranean',
    name: "L'Étoile",
    cuisine: 'Gastronomia Mediterrânea Autoral (2 Estrelas Michelin)',
    tagline: 'Uma Odisséia Culinária Banhada pelo Mar',
    description: "Sob o comando do renomado Chef Jean-Luc Moreau, L'Étoile oferece pratos que exaltam os insumos mais frescos do Mediterrâneo, preparados com técnicas de alta precisão e apresentação artística.",
    chef: 'Jean-Luc Moreau',
    chefTitle: 'Executive Chef & Diretor Gastronômico',
    chefQuote: 'A verdadeira sofisticação na cozinha reside na capacidade de honrar a pureza do ingrediente natural.',
    hours: '19:00 - 23:30 (Reserva Obrigatória)',
    dressCode: 'Elegante / Passeio Completo',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85',
    chefImage: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=85',
    menuCategories: [
      {
        category: 'Entradas de Autor',
        items: [
          { name: 'Carpaccio de Lagostim Real', description: 'Geleia de Água de Tomate, Caviar Oscietra e Flor de Sal Marinho', price: 110, pairing: 'Chablis Premier Cru 2020' },
          { name: 'Tartare de Atum Bluefin', description: 'Emulsão de Yuzu, Trufa Branca de Alba e Crocante de Sésamo Black', price: 95, pairing: 'Dom Pérignon Vintage 2013' },
        ]
      },
      {
        category: 'Pratos Principais',
        items: [
          { name: 'Robalo Selvagem em Crosta de Ervas', description: 'Musseline de Alcachofra, Molho de Açafrão Puro e Espuma de Mar', price: 185, pairing: 'Meursault Domaine des Comtes Lafon' },
          { name: 'Filet Mignon de Wagyu A5', description: 'Ravioli de Cogumelos Porcini, Redução de Barolo e Trufa Negra Fresca', price: 230, pairing: 'Château Margaux Premier Grand Cru' },
        ]
      },
      {
        category: 'Sobremesas Sublime',
        items: [
          { name: 'Esfera de Cobre e Cacau 70%', description: 'Gelato de Baunilha de Madagascar, Calda de Caramelo Salgado e Folha de Ouro', price: 55, pairing: 'Château d’Yquem Sauternes' }
        ]
      }
    ]
  },
  {
    id: 'nami-japanese',
    name: 'NAMI Omakase',
    cuisine: 'Cozinha Japonesa Contemporânea & Kaiseki',
    tagline: 'Precisão Milenar e Ingredientes Oceânicos Selecionados',
    description: 'Apenas 12 assentos no balcão de madeira Hinoki. O Chef Kenji Takahashi prepara um menu degustação omakase utilizando frutos do mar pescados no mesmo dia e importados diariamente de Tsukiji.',
    chef: 'Kenji Takahashi',
    chefTitle: 'Master Sushiman',
    chefQuote: 'Cada fatia de peixe conta a história da maré e do tempo.',
    hours: '18:30 - 22:30',
    dressCode: 'Esporte Fino Elegante',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=85',
    chefImage: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=85',
    menuCategories: [
      {
        category: 'Omakase Signature Experience (14 Etapas)',
        items: [
          { name: 'Nigiri de Otoro Flambado', description: 'Com Wasabi Fresco Ralado na Hora e Sal de Vulcão', price: 280, pairing: 'Sake Dassai Beyond' },
          { name: 'Uni de Hokkaido & Caviar', description: 'Ovo de Codorna Poché e Alga Nori Crocante', price: 210, pairing: 'Champagne Krug Grande Cuvée' }
        ]
      }
    ]
  },
  {
    id: 'sabbia-beach-lounge',
    name: 'SABBIA Beach Club & Lounge',
    cuisine: 'Cozinha de Praia Sofisticada & Cocktails de Autor',
    tagline: 'Descontração Elegante Pé na Areia',
    description: 'Localizado diretamente na praia privativa. Trilha sonora ambiente suave, espreguiçadeiras estofadas, sushi bar de praia, ceviches frescos e mixologia de classe mundial.',
    chef: 'Camila Rossi',
    chefTitle: 'Chef de Cuisine & Mixologista Head',
    chefQuote: 'O frescor da praia transformado em arte líquida e gastronômica.',
    hours: '10:00 - 00:00',
    dressCode: 'Resort Wear Chic',
    image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=1200&q=85',
    chefImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
    menuCategories: [
      {
        category: 'Ceviches & Fresh Bowls',
        items: [
          { name: 'Ceviche Real de Cavaquinha', description: 'Leche de Tigre de Maracujá, Milho Crocante e Coentro Selvagem', price: 78 },
          { name: 'Tacos de Lagosta na Grelha', description: 'Guacamole de Abacate Hass, Pico de Gallo e Chipotle Smoked', price: 82 }
        ]
      }
    ]
  },
  {
    id: 'celeste-wine-vault',
    name: 'CELESTE Wine & Cheese Vault',
    cuisine: 'Adega Privativa & Tapas Finas',
    tagline: 'O Templo dos Vinhos Mais Raros do Mundo',
    description: 'Esculpido nas falésias subterrâneas com controle milimétrico de umidade e temperatura. Acomoda degustações privadas e pequenos grupos exclusivos.',
    chef: 'Matteo Bellini',
    chefTitle: 'Head Sommelier World Champion',
    chefQuote: 'Um bom vinho é uma cápsula do tempo guardada para momentos inesquecíveis.',
    hours: '17:00 - 01:00',
    dressCode: 'Elegante',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85',
    chefImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85',
    menuCategories: [
      {
        category: 'Seleção Sommelier',
        items: [
          { name: 'Tábua de Queijos Artesanais Europeus Raros', description: 'Acompanhada de favo de mel silvestre e torradas de brioche com trufas', price: 120 }
        ]
      }
    ]
  }
];

export const SPA_TREATMENTS_DATA: SpaTreatment[] = [
  {
    id: 'ocean-crystal-massage',
    name: 'Massagem de Pedras Aquecidas & Cristais Marinhos',
    durationMinutes: 90,
    price: 380,
    category: 'massage',
    description: 'Combina técnica sueca profunda com pedras vulcânicas e cristais de quartzo rosa energizados pela água do mar.',
    benefits: ['Alívio muscular profundo', 'Redução de estresse', 'Equilíbrio energético corporal']
  },
  {
    id: 'gold-collagen-facial',
    name: 'Facial de Ouro 24K e Células-Mãe Marinhas',
    durationMinutes: 75,
    price: 450,
    category: 'facial',
    description: 'Tratamento rejuvenescedor intensivo com máscara de ouro puro 24 quilates e peptídeos de algas de profundidade.',
    benefits: ['Efeito lifting imediato', 'Luminosidade radiante', 'Hidratação celular profunda']
  },
  {
    id: 'caviar-body-wrap',
    name: 'Envolturamento Corporal de Caviar & Seda',
    durationMinutes: 90,
    price: 490,
    category: 'body',
    description: 'Nutrição corporal extrema com extrato concentrado de caviar e proteínas puras de seda.',
    benefits: ['Regeneração tissular', 'Textura aveludada da pele', 'Desintoxicação linfática']
  },
  {
    id: 'sanctuary-royal-ritual',
    name: 'Ritual Real Aurelia Sanctuary (3 Horas)',
    durationMinutes: 180,
    price: 880,
    category: 'ritual',
    description: 'A jornada definitiva de bem-estar: banho de imersão com óleos de jasmim, esfoliação, massagem a 4 mãos e almoço orgânico privativo.',
    benefits: ['Renovação total de corpo e mente', 'Experiência sensorial completa', 'Atendimento exclusivo de 2 terapeutas']
  }
];

export const MAP_HOTSPOTS: MapHotspot[] = [
  {
    id: 'spot-presidential',
    name: 'Aurelia Royal Sanctuary Villa',
    type: 'suite',
    xPercent: 18,
    yPercent: 32,
    description: 'A vila mais exclusiva do complexo, situada nas falésias com heliponto e praia privativos.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=85',
    highlights: ['Heliponto Privativo', 'Praia Exclusiva com Elevador', 'Mordomo 24h']
  },
  {
    id: 'spot-overwater',
    name: 'Vilas Sobre a Lagoa (Overwater)',
    type: 'suite',
    xPercent: 62,
    yPercent: 78,
    description: 'Bungalows suspensos sobre as águas turquesas com acesso direto ao recife de coral.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
    highlights: ['Piso de Vidro Observatório', 'Rede sobre o Mar', 'Snorkel Privativo']
  },
  {
    id: 'spot-infinity-pool',
    name: 'Complexo de Piscinas de Borda Infinita',
    type: 'pool',
    xPercent: 45,
    yPercent: 48,
    description: '3 níveis de piscinas aquecidas que parecem se fundir diretamente com o oceano.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=85',
    highlights: ['Bar Molhado com Barman Dedicado', 'Cabanas VIP Climatizadas', 'Som Subaquático']
  },
  {
    id: 'spot-letoile',
    name: "Restaurante Michelin L'Étoile",
    type: 'dining',
    xPercent: 35,
    yPercent: 28,
    description: 'Alta gastronomia mediterrânea autoral com vista panorâmica do mar.',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=85',
    highlights: ['2 Estrelas Michelin', 'Adega Subterrânea', 'Chef Jean-Luc Moreau']
  },
  {
    id: 'spot-spa',
    name: 'Aurelia Cliffside Spa Sanctuary',
    type: 'spa',
    xPercent: 78,
    yPercent: 22,
    description: 'Santuário de bem-estar holístico com cabines abertas para o som das ondas.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=85',
    highlights: ['Circuito de Hidroterapia', 'Tratamentos com Ouro 24K', 'Jardim Zen de Meditação']
  },
  {
    id: 'spot-marina',
    name: 'Marina e Clube Náutico Privativo',
    type: 'marina',
    xPercent: 88,
    yPercent: 65,
    description: 'Atracadouro para iates de grande porte, jet skis e expedições marítimas.',
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=800&q=85',
    highlights: ['Iates Sunseeker', 'Escola de Vela e SUP', 'Transfer Náutico']
  },
  {
    id: 'spot-beach',
    name: 'Sabbia Beach Club',
    type: 'beach',
    xPercent: 32,
    yPercent: 70,
    description: 'Praia privativa de areias brancas com serviço de garçom em cabanas e caviar bar.',
    image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=800&q=85',
    highlights: ['Espreguiçadeiras King-Size', 'Caviar & Champagne Bar', 'Esportes Aquáticos Não-Motorizados']
  },
  {
    id: 'spot-helipad',
    name: 'Heliponto das Falésias',
    type: 'helipad',
    xPercent: 12,
    yPercent: 15,
    description: 'Recepção VIP para chegadas e partidas de helicóptero com trânsito imediato para a vila.',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=85',
    highlights: ['Operação 24 Horas', 'Lounge VIP de Espera', 'Check-in Direto na Aterrissagem']
  }
];

export const VIRTUAL_TOUR_SPOTS: VirtualTourSpot[] = [
  {
    id: 'tour-water-villa',
    title: 'Aurelia Overwater Haven',
    subtitle: 'Santuário Flutuante sobre o Recife de Coral',
    imageDay: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=90',
    imageNight: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=90',
    description: 'Explore a vila sobre a água. Observe os corais pelo piso transparente e desfrute da brisa marinha.',
    ambientSound: 'waves',
    hotspots: [
      { label: 'Piso Observatório de Vidro', info: 'Vidro temperado triplo com iluminação noturna subaquática', x: 30, y: 65 },
      { label: 'Piscina de Borda Infinita', info: 'Piscina privativa aquecida com borda em pedra vulcânica', x: 65, y: 50 },
      { label: 'Rede Suspensa', info: 'Rede de algodão egípcio suspensa diretamente sobre a lagoa', x: 80, y: 70 }
    ]
  },
  {
    id: 'tour-infinity-pool',
    title: 'Complexo Infinity Pool',
    subtitle: 'Fusão Perfeita entre Arquitetura e o Oceano',
    imageDay: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2000&q=90',
    imageNight: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=90',
    description: 'O coração social do resort. Espreguiçadeiras submersas e atendimento de coquetelaria sem sair da água.',
    ambientSound: 'lounge',
    hotspots: [
      { label: 'Bar Molhado Submerso', info: 'Carta de vinhos e coquetéis servidos diretamente na piscina', x: 40, y: 55 },
      { label: 'Cabanas Climatizadas VIP', info: 'Com cortinas de seda, ventiladores de teto e iPads de serviço', x: 20, y: 35 }
    ]
  },
  {
    id: 'tour-spa-sanctuary',
    title: 'Cliffside Spa Sanctuary',
    subtitle: 'Templo de Bem-Estar e Serenidade Abstrata',
    imageDay: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=2000&q=90',
    imageNight: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=90',
    description: 'Inspirado na estética japonesa zen e arquitetura orgânica de pedras naturais.',
    ambientSound: 'spa',
    hotspots: [
      { label: 'Cabine de Massagem Aberta', info: 'Com vista direta para o pôr do sol e brisa perfumada de flor de lótus', x: 50, y: 45 },
      { label: 'Jacuzzi de Hidroterapia Mineral', info: 'Água do mar enriquecida com magnésio a 38°C', x: 75, y: 60 }
    ]
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    title: 'Vila Presidencial ao Pôr do Sol',
    category: 'architecture',
    url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    caption: 'Linhas arquitetônicas limpas moldadas sobre a paisagem costeira natural.',
    aspect: 'wide'
  },
  {
    id: 'g2',
    title: 'Bungalows Overwater na Lagoa',
    category: 'suites',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    caption: 'Passadiço privativo de madeira teca sobre as águas azul-turquesa.',
    aspect: 'tall'
  },
  {
    id: 'g3',
    title: 'Jantar Michelin no L’Étoile',
    category: 'gastronomy',
    url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85',
    caption: 'Alta gastronomia servida com elegância clássica.',
    aspect: 'square'
  },
  {
    id: 'g4',
    title: 'Iate Privativo ao Entardecer',
    category: 'experiences',
    url: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=85',
    caption: 'Navegação exclusiva em águas profundas ao pôr do sol.',
    aspect: 'wide'
  },
  {
    id: 'g5',
    title: 'Piscina Infinity Noturna',
    category: 'architecture',
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
    caption: 'Iluminação subaquática de fibra ótica simulando o céu estrelado.',
    aspect: 'tall'
  },
  {
    id: 'g6',
    title: 'Massagem ao Ar Livre no Spa',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
    caption: 'Santuário de bem-estar integrado à brisa marinha.',
    aspect: 'square'
  },
  {
    id: 'g7',
    title: 'Prato do Chef - Carpaccio de Lagostim',
    category: 'gastronomy',
    url: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=85',
    caption: 'Detalhes culinários impecáveis com caviar e flores comestíveis.',
    aspect: 'square'
  },
  {
    id: 'g8',
    title: 'Praia Privativa Sabbia',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=1200&q=85',
    caption: 'Águas calmas e areias brancas protegidas.',
    aspect: 'wide'
  }
];

export const CABANAS_DATA: Cabana[] = [
  { id: 'c1', number: 1, location: 'Main Infinity Pool', status: 'available', pricePerDay: 450, capacity: 4, features: ['Serviço de Mordomo', 'Garrafa de Moët & Chandon', 'Frutas Frescas e Água de Coco'] },
  { id: 'c2', number: 2, location: 'Main Infinity Pool', status: 'reserved', pricePerDay: 450, capacity: 4, features: ['Serviço de Mordomo', 'Garrafa de Moët & Chandon', 'iPad e Som Bluetooth'] },
  { id: 'c3', number: 3, location: 'Adults Cliffside Pool', status: 'premium', pricePerDay: 650, capacity: 2, features: ['Vista Panorâmica do Pôr do Sol', 'Dom Pérignon Vintage', 'Tratamento de Pés de 30min na Cabana'] },
  { id: 'c4', number: 4, location: 'Adults Cliffside Pool', status: 'available', pricePerDay: 650, capacity: 2, features: ['Vista Panorâmica do Pôr do Sol', 'Dom Pérignon Vintage', 'Almoço Privativo na Espreguiçadeira'] },
  { id: 'c5', number: 5, location: 'Private Beach Cove', status: 'available', pricePerDay: 550, capacity: 6, features: ['Cabana Pé na Areia', 'Espreguiçadeiras King', 'Acesso Privativo aos SUPs'] },
  { id: 'c6', number: 6, location: 'Private Beach Cove', status: 'available', pricePerDay: 550, capacity: 6, features: ['Cabana Pé na Areia', 'Espreguiçadeiras King', 'Caixa Térmica Gourmet'] },
];
