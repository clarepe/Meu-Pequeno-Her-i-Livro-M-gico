export type Book = {
  id: string;
  title: string;
  coverSuffix: string;
  description: string;
  ageRange: string;
  image: string;
  imageAlt: string;
  previewImage: string;
};

export const BOOK_PRICE = "R$ 29,90";

export const books: Book[] = [
  {
    id: "espaco",
    title: "Além das Estrelas",
    coverSuffix: "além das estrelas",
    description: "Uma viagem espacial sobre coragem, amizade e descobertas.",
    ageRange: "3 a 8 anos",
    image: "/images/livro-espaco.svg",
    imageAlt: "Jovem astronauta em um mundo estrelado, ao lado de um foguete",
    previewImage: "/images/previa-espaco.svg",
  },
  {
    id: "dinossauros",
    title: "O Vale dos Dinossauros",
    coverSuffix: "no vale dos dinossauros",
    description: "Uma expedição encantadora com um dinossauro muito especial.",
    ageRange: "2 a 7 anos",
    image: "/images/livro-dinossauros.svg",
    imageAlt: "Jovem explorador ao lado de um dinossauro verde",
    previewImage: "/images/previa-dinossauros.svg",
  },
  {
    id: "oceano",
    title: "O Reino do Oceano",
    coverSuffix: "no reino do oceano",
    description: "Um passeio pelo mar para aprender sobre afeto e imaginação.",
    ageRange: "3 a 8 anos",
    image: "/images/livro-oceano.svg",
    imageAlt: "Jovem aventureiro ao lado de uma baleia em um reino submarino",
    previewImage: "/images/previa-oceano.svg",
  },
  {
    id: "castelo",
    title: "O Castelo das Nuvens",
    coverSuffix: "no castelo das nuvens",
    description: "Uma aventura encantada sobre amizade, coragem e gentileza.",
    ageRange: "3 a 8 anos",
    image: "/images/livro-castelo.svg",
    imageAlt: "Pequeno príncipe diante de um castelo encantado",
    previewImage: "/images/previa-castelo.svg",
  },
];
