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

    expect(message).toContain("Nome da criança: Helena");
    expect(message).toContain("Idade: 5 anos");
    expect(message).toContain("História escolhida: Além das Estrelas");
    expect(message).toContain("Dedicatória: Para a nossa pequena exploradora");
  });
});