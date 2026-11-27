import { BOOK_PRICE } from "@/data/books";

const WHATSAPP_NUMBER = "5511987288882";

export const WHATSAPP_CONTACT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Vim pelo site Meu Pequeno Sonhador e gostaria de saber mais sobre os livros personalizados.",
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
    "Olá! Quero criar um livro no Meu Pequeno Sonhador.",
    "",
    `Nome da criança: ${order.childName}`,
    `Idade: ${ageLabel}`,
    `História escolhida: ${order.bookTitle}`,
    `Dedicatória: ${order.dedication?.trim() || "Quero ajuda para criar"}`,
    `Valor divulgado: ${BOOK_PRICE}`,
    "",
    "Pode me orientar sobre os próximos passos?",
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}