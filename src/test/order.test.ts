import { describe, expect, it } from "vitest";

import { BOOK_PRICE } from "@/data/books";
import { createWhatsAppOrderUrl } from "@/lib/order";

describe("pedido pelo WhatsApp", () => {
  it("usa o preço inicial escolhido de R$ 29,90", () => {
    expect(BOOK_PRICE).toBe("R$ 29,90");
  });

  it("inclui os dados da criança e a história na mensagem", () => {
    const url = createWhatsAppOrderUrl({
      childName: "Helena",
      age: "5",
      bookTitle: "Além das Estrelas",
      dedication: "Para a nossa pequena exploradora",
    });
    const message = decodeURIComponent(url);

    expect(message).toContain("*Nome da criança na capa:* Helena");
    expect(message).toContain("*Idade selecionada:* 5 anos");
    expect(message).toContain("*História escolhida:* Além das Estrelas");
    expect(message).toContain("*Dedicatória da primeira página:* Para a nossa pequena exploradora");
    expect(message).toContain("Livro Digital Personalizado — R$ 29,90");
    expect(message).toContain("📸 Estou enviando abaixo a foto de referência da criança para a criação do personagem!");
  });
  it("informa quando não há dedicatória", () => {
    const message = new URL(createWhatsAppOrderUrl({ childName: "Ana", age: "1", bookTitle: "O Castelo das Nuvens" })).searchParams.get("text");
    expect(message).toContain("*Dedicatória da primeira página:* Não informada");
    expect(message).toContain("*Idade selecionada:* 1 ano");
  });
});