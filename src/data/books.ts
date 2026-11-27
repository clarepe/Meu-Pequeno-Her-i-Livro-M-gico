export type Book = { id:string; category:string; title:string; coverSuffix:string; description:string; ageRange:string; image:string; imageAlt:string; };
export const BOOK_PRICE = "R$ 29,90";
export const allBooks: Book[] = [
  {
    "id": "espaco",
    "title": "Além das Estrelas",
    "coverSuffix": "além das estrelas",
    "description": "Uma viagem espacial sobre coragem e amizade.",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-espaco.svg",
    "imageAlt": "Capa ilustrativa: Além das Estrelas",
    "category": "Aventuras"
  },
  {
    "id": "dinossauros",
    "title": "O Vale dos Dinossauros",
    "coverSuffix": "no vale dos dinossauros",
    "description": "Uma aventura entre gigantes pré-históricos.",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-dinossauros.svg",
    "imageAlt": "Capa ilustrativa: O Vale dos Dinossauros",
    "category": "Aventuras"
  },
  {
    "id": "oceano",
    "title": "O Reino do Oceano",
    "coverSuffix": "no reino do oceano",
    "description": "Descubra a magia e os amigos do fundo do mar.",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-oceano.svg",
    "imageAlt": "Capa ilustrativa: O Reino do Oceano",
    "category": "Aventuras"
  },
  {
    "id": "floresta",
    "title": "A Floresta dos Segredos",
    "coverSuffix": "na floresta dos segredos",
    "description": "Uma missão de amizade entre animais falantes.",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-floresta.svg",
    "imageAlt": "Capa ilustrativa: A Floresta dos Segredos",
    "category": "Animais"
  },
  {
    "id": "castelo",
    "title": "O Castelo das Nuvens",
    "coverSuffix": "no castelo das nuvens",
    "description": "Um reino onde a gentileza é o maior poder.",
    "ageRange": "3 a 10 anos",
    "image": "/images/capa-castelo.svg",
    "imageAlt": "Capa ilustrativa: O Castelo das Nuvens",
    "category": "Princesas"
  },
  {
    "id": "heroi",
    "title": "A Liga da Coragem",
    "coverSuffix": "na liga da coragem",
    "description": "Superpoderes, solidariedade e imaginação.",
    "ageRange": "3 a 10 anos",
    "image": "/images/capa-heroi.svg",
    "imageAlt": "Capa ilustrativa: A Liga da Coragem",
    "category": "Heróis"
  },
  {
    "id": "futebol",
    "title": "O Gol dos Sonhos",
    "coverSuffix": "no gol dos sonhos",
    "description": "Uma história de equipe e perseverança.",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-futebol.svg",
    "imageAlt": "Capa ilustrativa: O Gol dos Sonhos",
    "category": "Esportes"
  },
  {
    "id": "biblia",
    "title": "A Arca da Esperança",
    "coverSuffix": "na arca da esperança",
    "description": "Inspirada na história de Noé e no cuidado com os animais.",
    "ageRange": "3 a 10 anos",
    "image": "/images/capa-biblia.svg",
    "imageAlt": "Capa ilustrativa: A Arca da Esperança",
    "category": "Cristão"
  },
  {
    "id": "fazenda",
    "title": "Um Dia na Fazenda",
    "coverSuffix": "na fazenda encantada",
    "description": "Descobertas com animais e pequenas responsabilidades.",
    "ageRange": "2 a 6 anos",
    "image": "/images/cena-fazenda.svg",
    "imageAlt": "Capa ilustrativa: Um Dia na Fazenda",
    "category": "Animais"
  },
  {
    "id": "musica",
    "title": "A Orquestra da Alegria",
    "coverSuffix": "na orquestra da alegria",
    "description": "Descubra talentos, sons e novas amizades.",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-musica.svg",
    "imageAlt": "Capa ilustrativa: A Orquestra da Alegria",
    "category": "Educação"
  },
  {
    "id": "maes",
    "title": "Mamãe, Minha Super-Heroína",
    "category": "Dia das Mães",
    "description": "Uma homenagem cheia de carinho e gratidão.",
    "coverSuffix": "Mamãe, Minha Super-Heroína",
    "ageRange": "3 a 10 anos",
    "image": "/images/capa-maes.svg",
    "imageAlt": "Ilustração: Mamãe, Minha Super-Heroína"
  },
  {
    "id": "pais",
    "title": "Meu Pai, Meu Companheiro",
    "category": "Dia dos Pais",
    "description": "Uma aventura para celebrar momentos juntos.",
    "coverSuffix": "Meu Pai, Meu Companheiro",
    "ageRange": "3 a 10 anos",
    "image": "/images/capa-pais.svg",
    "imageAlt": "Ilustração: Meu Pai, Meu Companheiro"
  },
  {
    "id": "natal",
    "title": "Uma Noite de Natal",
    "category": "Natal",
    "description": "Uma noite de união, alegria e esperança.",
    "coverSuffix": "Uma Noite de Natal",
    "ageRange": "3 a 10 anos",
    "image": "/images/capa-natal.svg",
    "imageAlt": "Ilustração: Uma Noite de Natal"
  },
  {
    "id": "aniversario",
    "title": "Meu Aniversário Mágico",
    "category": "Aniversário",
    "description": "Um dia especial para celebrar a vida.",
    "coverSuffix": "Meu Aniversário Mágico",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-aniversario.svg",
    "imageAlt": "Ilustração: Meu Aniversário Mágico"
  },
  {
    "id": "familia",
    "title": "O Tesouro da Nossa Família",
    "category": "Família",
    "description": "Memórias e descobertas com quem amamos.",
    "coverSuffix": "O Tesouro da Nossa Família",
    "ageRange": "3 a 10 anos",
    "image": "/images/cena-familia.svg",
    "imageAlt": "Ilustração: O Tesouro da Nossa Família"
  }
];

// Apenas livros com capas ilustradas completas são apresentados na vitrine pública.
export const books = allBooks.filter(book => ["biblia","castelo","heroi","maes","pais","natal"].includes(book.id));
