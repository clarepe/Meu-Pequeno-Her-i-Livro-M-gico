import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  FileText,
  Gift,
  Heart,
  Image as ImageIcon,
  Menu,
  MessageCircle,
  Palette,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import { BOOK_PRICE, books, type Book } from "@/data/books";
import { createWhatsAppOrderUrl, WHATSAPP_CONTACT_URL } from "@/lib/order";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Livros personalizados para crianças | Meu Pequeno Sonhador" },
      {
        name: "description",
        content:
          "Crie um livro digital com o nome e a dedicação da criança. Escolha a aventura e peça pelo WhatsApp a partir de R$ 29,90.",
      },
      { property: "og:title", content: "Meu Pequeno Sonhador | Livros personalizados" },
      {
        property: "og:description",
        content: "A criança que você ama como protagonista de uma história única.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navItems = [
  { label: "Histórias", href: "#livros" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
];

const faqs = [
  {
    question: "Como recebo o livro?",
    answer:
      "Depois de combinar os detalhes e confirmar o pedido pelo WhatsApp, você recebe o livro digital em PDF para ler na tela, salvar ou imprimir.",
  },
  {
    question: "A criança aparece nas ilustrações?",
    answer:
      "Durante o atendimento, você envia fotografias autorizadas para nossa equipe preparar as montagens personalizadas. O estilo e o acabamento são combinados antes do pedido.",
  },
  {
    question: "Posso escrever uma dedicatória?",
    answer:
      "Pode. Você pode enviar sua dedicatória já no formulário ou criar uma mensagem especial com a nossa ajuda pelo WhatsApp.",
  },
  {
    question: "Como funciona o pagamento e o prazo?",
    answer:
      "As formas de pagamento e o prazo de produção são confirmados no WhatsApp antes do início do trabalho. Nenhuma cobrança é feita pelo site.",
  },
];

function Brand() {
  return (
    <a href="#inicio" className="group flex shrink-0 items-center gap-3" aria-label="Meu Pequeno Sonhador, início">
      <span className="relative flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform group-hover:-rotate-3">
        <BookOpen className="size-6" strokeWidth={1.8} />
        <Sparkles className="absolute -right-1 -top-1 size-4 text-gold" fill="currentColor" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-tight text-secondary sm:text-2xl">
          Meu Pequeno Sonhador
        </span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
          histórias para chamar de suas
        </span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-card/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Brand />
        <nav className="hidden items-center gap-2 md:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-bold text-secondary transition-colors hover:bg-accent/60 hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#personalizar"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-extrabold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          Criar meu livro
          <ArrowRight className="size-4" />
        </a>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border text-secondary md:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {menuOpen && (
        <nav id="menu-mobile" className="border-t border-border bg-card px-5 py-4 md:hidden" aria-label="Navegação móvel">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 font-bold text-secondary hover:bg-accent/60"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#personalizar"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-extrabold text-primary-foreground"
            >
              Criar meu livro
              <ArrowRight className="size-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const features = [
    { icon: FileText, text: "Livro digital em PDF" },
    { icon: ImageIcon, text: "Montagens com fotos da criança" },
    { icon: Heart, text: "Nome e dedicatória" },
    { icon: Gift, text: "Um presente para guardar" },
  ];

  return (
    <section id="inicio" className="relative overflow-hidden">
      <Star className="animate-twinkle absolute left-[5%] top-16 size-5 text-gold" fill="currentColor" />
      <Star className="absolute bottom-20 right-[4%] size-7 rotate-12 text-primary/25" fill="currentColor" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12 lg:py-24">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-accent/45 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
            <Sparkles className="size-4" />
            Livros personalizados para crianças
          </div>
          <h1 className="text-balance mt-6 font-display text-5xl font-bold leading-[1.04] tracking-tight text-secondary sm:text-6xl lg:text-[4.25rem]">
            Toda criança merece uma <span className="text-primary">história só dela.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Nome na capa, fotografias personalizadas e uma aventura cheia de carinho para ler em família e guardar para sempre.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3 shadow-sm">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/60 text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm font-bold text-secondary">{text}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-end gap-x-3 gap-y-1">
            <span className="font-display text-2xl font-semibold text-secondary">A partir de</span>
            <span className="font-display text-3xl font-bold text-primary">{BOOK_PRICE}</span>
            <span className="pb-1 text-sm font-semibold text-muted-foreground">pagamento único</span>
          </div>
          <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#personalizar"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-extrabold text-primary-foreground lift-shadow transition-transform hover:-translate-y-1"
            >
              <Sparkles className="size-5" />
              Criar a história agora
            </a>
            <a href="#livros" className="inline-flex items-center gap-1 px-2 py-3 text-sm font-extrabold text-secondary hover:text-primary">
              Ver aventuras
              <ChevronRight className="size-4" />
            </a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Check className="size-4 text-sage" strokeWidth={3} />
            Você combina todos os detalhes antes de confirmar
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:mx-0">
          <div className="animate-float-gently absolute -right-3 -top-7 z-20 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:-right-6">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-accent text-primary">
                <Heart className="size-4" fill="currentColor" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-secondary">Feito para ser único</p>
                <p className="text-xs text-muted-foreground">como cada criança</p>
              </div>
            </div>
          </div>
          <div className="storybook-shadow overflow-hidden rounded-[2rem] border-8 border-card bg-card lg:rotate-1">
            <img
              src="/images/capa-castelo.svg"
              alt="Ilustração de um reino encantado com uma pequena princesa"
              className="aspect-[4/3] w-full object-cover"
              fetchPriority="high"
            />
            <div className="paper-dots px-6 py-6 sm:px-8">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">Um trechinho da imaginação</p>
              <p className="mt-3 font-serif text-base leading-relaxed text-secondary sm:text-lg">
                “De repente, as páginas se encheram de estrelas. — Esta aventura é minha! — sorriu a pequena protagonista.”
              </p>
            </div>
          </div>
          <p className="mt-5 text-center font-handwritten text-2xl font-medium text-primary">
            Toda grande história começa com um nome especial.
          </p>
        </div>
      </div>
    </section>
  );
}

function BookCard({ book, onChoose }: { book: Book; onChoose: (id: string) => void }) {
  const [showSample, setShowSample] = useState(false);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-background transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted">
      <div className="relative overflow-hidden">
        <img
          src={book.image}
          alt={book.imageAlt}
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1.5 text-xs font-extrabold text-secondary shadow-sm">
          {book.ageRange}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold text-secondary">{book.title}</h3>
        <p className="mt-2 mb-5 min-h-12 leading-relaxed text-muted-foreground">{book.description}</p>
        <button
          type="button"
          onClick={() => onChoose(book.id)}
          className="mt-auto inline-flex w-full items-center justify-between rounded-full border border-primary/30 px-5 py-3 text-sm font-extrabold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Personalizar esta história
          <ArrowRight className="size-4" />
        </button>
        <button type="button" className="mt-3 text-sm font-bold text-primary underline underline-offset-4" aria-expanded={showSample} onClick={() => setShowSample(v => !v)}>{showSample ? "Fechar amostra" : "Ver amostra do modelo"}</button>
        {showSample && <div className="mt-4 rounded-2xl border border-border bg-card p-3"><p className="mb-3 text-sm font-bold text-primary">Uma página por dentro do livro</p>{book.id === "castelo" && <a href="/atelier-historia.html?preview=1" className="mb-3 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-primary-foreground">Ler a história ilustrada — 10 páginas</a>}<a href={`/images/pagina-${book.id}.svg`} target="_blank" rel="noopener noreferrer"><img src={`/images/pagina-${book.id}.svg`} alt={`Amostra ilustrada de ${book.title}`} className="w-full rounded-xl object-contain" style={{aspectRatio:"3/4"}} loading="lazy"/></a><p className="mt-2 text-xs text-muted-foreground">Amostra ilustrativa de montagem. Nossa equipe personaliza as fotos e mensagens antes da entrega.</p><p className="mt-2 text-xs text-primary">Clique na imagem para ampliar.</p></div>}
      </div>
    </article>
  );
}

function BooksSection({ onChoose }: { onChoose: (id: string) => void }) {
  const [category, setCategory] = useState("Todos");
  const categories = ["Todos", ...new Set(books.map(b => b.category))];
  const visible = books.filter(b => category === "Todos" || b.category === category);
  return (
    <section id="livros" className="border-y border-border/60 bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Escolha uma aventura</p>
          <h2 className="text-balance mt-3 font-display text-4xl font-bold text-secondary sm:text-5xl">
            Um universo de histórias para sonhar.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Cada história é preparada com o nome da criança e uma dedicatória escolhida por você.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2" aria-label="Coleções">{categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={`rounded-full px-4 py-2 text-sm font-bold border ${category === c ? "bg-primary text-primary-foreground" : "bg-background text-secondary"}`}>{c}</button>)}</div>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((book) => (
            <BookCard key={book.id} book={book} onChoose={onChoose} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: Palette,
      title: "Escolha a aventura",
      text: "Encontre o tema que mais tem a ver com o universo da criança.",
    },
    {
      number: "02",
      icon: Heart,
      title: "Conte quem é o herói",
      text: "Envie o nome, a idade e a dedicatória. Depois, combinamos os detalhes do personagem.",
    },
    {
      number: "03",
      icon: BookOpen,
      title: "Receba e viva a história",
      text: "Após a confirmação, preparamos seu livro digital para você ler e guardar.",
    },
  ];

  return (
    <section id="como-funciona" className="night-sky relative overflow-hidden py-20 text-secondary-foreground sm:py-24">
      <Star className="absolute right-[8%] top-12 size-8 text-gold/60" fill="currentColor" />
      <Star className="absolute bottom-16 left-[5%] size-4 text-gold/45" fill="currentColor" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold">Simples do começo ao final feliz</p>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Como a mágica acontece</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, text }) => (
            <div key={number} className="relative rounded-3xl border border-secondary-foreground/15 bg-secondary-foreground/5 p-7 backdrop-blur-sm">
              <span className="absolute right-6 top-5 font-display text-4xl font-semibold text-secondary-foreground/15">{number}</span>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-secondary-foreground/75">{text}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-3xl items-center justify-center gap-3 text-center text-sm font-semibold text-secondary-foreground/75">
          <ShieldCheck className="size-5 shrink-0 text-gold" />
          Atendimento próximo pelo WhatsApp, com todos os detalhes combinados antes da produção.
        </div>
      </div>
    </section>
  );
}

function CoverPreview({ book, childName, dedication }: { book: Book; childName: string; dedication: string }) {
  return (
    <div className="lg:sticky lg:top-28">
      <p className="mb-4 text-center text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Sua capa ganha vida aqui</p>
      <div className="storybook-shadow mx-auto max-w-md overflow-hidden rounded-[1.75rem] border-[7px] border-card bg-card">
        <div className="relative">
          <img src={book.image} alt="" className="aspect-[4/5] w-full object-cover" />
          <div className="cover-shade absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-center text-secondary-foreground">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-gold">Meu Pequeno Sonhador apresenta</p>
            <p className="text-balance mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
              {childName.trim() || "Seu pequeno"}
            </p>
            <p className="mt-1 font-display text-xl font-medium text-gold">{book.coverSuffix}</p>
          </div>
        </div>
        <div className="paper-dots px-6 py-5 text-center">
          <Heart className="mx-auto size-4 text-primary" fill="currentColor" />
          <p className="mt-2 font-serif text-sm italic leading-relaxed text-secondary">
            {dedication.trim() || "Uma história para ler, imaginar e guardar."}
          </p>
        </div>
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        Prévia ilustrativa. O personagem e os textos são combinados durante o atendimento.
      </p>
    </div>
  );
}

function PersonalizationForm({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  const [childName, setChildName] = useState("");
  const [age, setAge] = useState("");
  const [dedication, setDedication] = useState("");
  const selectedBook = books.find((book) => book.id === selectedId) ?? books[0]!;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = createWhatsAppOrderUrl({
      childName: childName.trim(),
      age,
      bookTitle: selectedBook.title,
      dedication,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="personalizar" className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Vamos começar?</p>
          <h2 className="text-balance mt-3 font-display text-4xl font-bold text-secondary sm:text-5xl">Conte quem será o protagonista</h2>
          <p className="mt-4 text-lg text-muted-foreground">Preencha os primeiros detalhes e veja uma prévia da capa.</p>
        </div>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <form onSubmit={handleSubmit} className="storybook-shadow rounded-3xl border border-border/80 bg-card p-6 sm:p-8">
            <div className="grid gap-6 sm:grid-cols-[1fr_0.55fr]">
              <div>
                <label htmlFor="childName" className="text-sm font-extrabold text-secondary">Nome da criança</label>
                <input
                  id="childName"
                  name="childName"
                  value={childName}
                  onChange={(event) => setChildName(event.target.value)}
                  placeholder="Como deve aparecer na capa?"
                  maxLength={30}
                  required
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3.5 text-secondary outline-none transition placeholder:text-muted-foreground/65 focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="age" className="text-sm font-extrabold text-secondary">Idade</label>
                <select
                  id="age"
                  name="age"
                  value={age}
                  onChange={(event) => setAge(event.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3.5 text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="" disabled>Selecione</option>
                  {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => (
                    <option key={value} value={value}>{value} {value === 1 ? "ano" : "anos"}</option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="mt-7">
              <legend className="text-sm font-extrabold text-secondary">Escolha a história</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {books.map((book) => (
                  <label
                    key={book.id}
                    className={`relative flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition-all sm:flex-col sm:items-start ${
                      selectedId === book.id
                        ? "border-primary bg-accent/45 ring-2 ring-primary/15"
                        : "border-border bg-background hover:border-primary/45"
                    }`}
                  >
                    <input
                      type="radio"
                      name="story"
                      value={book.id}
                      checked={selectedId === book.id}
                      onChange={() => onSelect(book.id)}
                      className="sr-only"
                    />
                    <img src={book.image} alt="" className="size-14 rounded-xl object-cover sm:aspect-video sm:w-full" />
                    <span className="text-sm font-extrabold leading-snug text-secondary">{book.title}</span>
                    {selectedId === book.id && (
                      <span className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-7">
              <div className="flex items-end justify-between gap-3">
                <label htmlFor="dedication" className="text-sm font-extrabold text-secondary">Dedicatória <span className="font-normal text-muted-foreground">(opcional)</span></label>
                <span className="text-xs text-muted-foreground">{dedication.length}/160</span>
              </div>
              <textarea
                id="dedication"
                name="dedication"
                value={dedication}
                onChange={(event) => setDedication(event.target.value)}
                placeholder="Escreva uma mensagem de carinho para a primeira página..."
                maxLength={160}
                rows={4}
                className="mt-2 w-full resize-none rounded-xl border border-input bg-background px-4 py-3.5 text-secondary outline-none transition placeholder:text-muted-foreground/65 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="mt-6 rounded-2xl bg-muted/70 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              Na conversa, você também poderá enviar uma foto de referência para orientar a criação do personagem.
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-extrabold text-primary-foreground lift-shadow transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-5" />
              Montar pedido no WhatsApp
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
              O WhatsApp abrirá com os dados preenchidos. O pedido só é confirmado depois da conversa.
            </p>
          </form>
          <CoverPreview book={selectedBook} childName={childName} dedication={dedication} />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="duvidas" className="bg-card py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Antes de abrir o livro</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-secondary">Dúvidas de quem ama presentear</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Se ficar alguma dúvida, chame a gente no WhatsApp. Será um prazer ajudar.
          </p>
          <a href={WHATSAPP_CONTACT_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-extrabold text-primary hover:underline">
            <MessageCircle className="size-5" />
            Falar com a gente
          </a>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-1">
              <summary className="flex list-none items-center justify-between gap-5 py-5 font-display text-xl font-semibold text-secondary marker:hidden">
                {faq.question}
                <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-12">
        <Star className="mx-auto size-7 text-gold" fill="currentColor" />
        <h2 className="text-balance mx-auto mt-5 max-w-3xl font-display text-4xl font-bold text-secondary sm:text-5xl">
          Uma lembrança que cabe nas páginas e fica para sempre no coração.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Escolha uma aventura e transforme o seu pequeno no protagonista.
        </p>
        <a href="#personalizar" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-extrabold text-primary-foreground lift-shadow transition-transform hover:-translate-y-1">
          <Sparkles className="size-5" />
          Criar meu livro
        </a>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row lg:px-12">
          <Brand />
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Navegação do rodapé">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-bold text-muted-foreground hover:text-primary">{item.label}</a>
            ))}
            <a href={WHATSAPP_CONTACT_URL} target="_blank" rel="noreferrer" className="text-sm font-bold text-primary hover:underline">WhatsApp</a>
          </nav>
        </div>
        <div className="border-t border-border/70 px-5 py-5 text-center text-xs text-muted-foreground">
          © 2026 Meu Pequeno Sonhador. Histórias feitas com carinho no Brasil.
        </div>
      </div>
    </footer>
  );
}

function Index() {
  const [selectedBookId, setSelectedBookId] = useState(books[0]!.id);

  function chooseBook(id: string) {
    setSelectedBookId(id);
    document.getElementById("personalizar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <BooksSection onChoose={chooseBook} />
        <HowItWorks />
        <PersonalizationForm selectedId={selectedBookId} onSelect={setSelectedBookId} />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}