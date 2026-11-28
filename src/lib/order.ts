import { BOOK_PRICE } from "@/data/books";

const WHATSAPP_NUMBER = "5511987288882";

export const WHATSAPP_CONTACT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Vim pelo site Meu Pequeno Herói e gostaria de saber mais sobre os livros personalizados.",
)}`;

export type OrderDetails = {
  childName: string;
  age: string;
  bookTitle: string;
  dedication?: string;
};

export function createWhatsAppOrderUrl(order: OrderDetails) {
  const ageLabel = `${order.age} ${order.age === "1" ? "ano" : "anos"}`;
  const lines = [
    "Olá! Gostaria de encomendar um livro personalizado do Meu Pequeno Herói — Livro Mágico ✨",
    "",
    `*Nome da criança na capa:* ${order.childName.trim()}`,
    `*Idade:* ${ageLabel}`,
    `*História escolhida:* ${order.bookTitle}`,
    `*Dedicatória da 1ª página:* ${order.dedication?.trim() || "Sem dedicatória"}`,
    `*Valor do livro digital:* ${BOOK_PRICE}`,
    "",
    "📸 Estou enviando logo abaixo a foto de referência da criança para a criação do personagem!",
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}