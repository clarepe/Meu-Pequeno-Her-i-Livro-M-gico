export type Book = {
  id: string;
  title: string;
  coverSuffix: string;
  description: string;
  ageRange: string;
  image: string;
  imageAlt: string;
};

export const BOOK_PRICE = "R$ 29,90";

export const books: Book[] = [
  {
    id: "espaco",
    title: "Além das Estrelas",
    coverSuffix: "além das estrelas",
    description: "Uma viagem espacial sobre coragem, amizade e descobertas.",
    ageRange: "3 a 8 anos",
    image: "/images/livro-espaco.webp",
    imageAlt: "Menina astronauta flutuando ao lado de um foguete e da lua",
  },
  {
    id: "dinossauros",
    title: "O Vale dos Dinossauros",
    coverSuffix: "no vale dos dinossauros",
    description: "Uma expedição encantadora com um dinossauro muito especial.",
    ageRange: "2 a 7 anos",
    image: "/images/livro-dinossauro.webp",
    imageAlt: "Menino ao lado de um dinossauro verde em uma floresta",
  },
  {
    id: "oceano",
    title: "O Reino do Oceano",
    coverSuffix: "no reino do oceano",
    description: "Um passeio pelo mar para aprender sobre afeto e imaginação.",
    ageRange: "3 a 8 anos",
    image: "/images/livro-oceano.webp",
    imageAlt: "Menina em um barco de papel navegando ao lado de uma baleia",
  },
];