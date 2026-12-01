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
    image: "/images/livro-espaco.png",
    imageAlt: "Jovem astronauta em um mundo estrelado, ao lado de um foguete",
    previewImage: "/images/cenas/espaco-1.png",
  },
  {
    id: "dinossauros",
    title: "O Vale dos Dinossauros",
    coverSuffix: "no vale dos dinossauros",
    description: "Uma expedição encantadora com um dinossauro muito especial.",
    ageRange: "2 a 7 anos",
    image: "/images/livro-dinossauros.png",
    imageAlt: "Jovem explorador ao lado de um dinossauro verde",
    previewImage: "/images/cenas/dinossauros-1.png",
  },
  {
    id: "oceano",
    title: "O Reino do Oceano",
    coverSuffix: "no reino do oceano",
    description: "Um passeio pelo mar para aprender sobre afeto e imaginação.",
    ageRange: "3 a 8 anos",
    image: "/images/livro-oceano.png",
    imageAlt: "Jovem aventureiro ao lado de uma baleia em um reino submarino",
    previewImage: "/images/cenas/oceano-1.png",
  },
  {
    id: "castelo",
    title: "O Castelo das Nuvens",
    coverSuffix: "no castelo das nuvens",
    description: "Uma aventura encantada sobre amizade, coragem e gentileza.",
    ageRange: "3 a 8 anos",
    image: "/images/livro-castelo.png",
    imageAlt: "Pequeno príncipe diante de um castelo encantado",
    previewImage: "/images/cenas/castelo-1.png",
  },
];


export type StoryPage = { title: string; paragraphs: [string,string,string]; artDirection: string };
export const storyPages: Record<string, StoryPage[]> = {
  "espaco": [
    {
      "title": "A carta que caiu do céu",
      "paragraphs": [
        "Naquela noite, o jardim cheirava a terra molhada. {nome} viu uma luz dançar entre as folhas e encontrou um envelope tão delicado que parecia feito de luar.",
        "Dentro dele havia um convite para visitar a Lua. O coração bateu depressa: nunca uma aventura tinha parecido tão grande, nem o mundo tão cheio de possibilidades.",
        "{nome} guardou o convite junto ao peito. Antes de partir, lembrou do abraço de quem ama — aquele carinho que acompanha a gente mesmo quando estamos longe."
      ],
      "artDirection": "Garden at blue hour, glowing envelope among wet leaves, child kneeling in wonder, distant rocket beyond flowering bushes"
    },
    {
      "title": "O foguete dos sonhos",
      "paragraphs": [
        "Atrás das árvores repousava um foguete prateado, com janelas redondas e pequenas luzes cor de mel. A porta abriu devagar, como se reconhecesse {nome}.",
        "No painel havia um mapa de constelações e um botão em forma de estrela. Com as mãos firmes e um sorriso curioso, a criança preparou a partida.",
        "Quando o foguete subiu, as casas ficaram pequeninas. {nome} acenou para o jardim e descobriu que sentir saudade também era uma forma de levar amor na bagagem."
      ],
      "artDirection": "Child fastening harness inside cozy silver rocket, warm instrument lights, garden visible through round window"
    },
    {
      "title": "O planeta azul",
      "paragraphs": [
        "Pela janela, a Terra parecia uma enorme pérola azul, envolvida por nuvens brancas. {nome} ficou em silêncio, admirando aquele lugar onde moravam tantos abraços.",
        "Um raio de sol atravessou a cabine e iluminou as mãos pequenas sobre o vidro. Lá embaixo havia rios, montanhas e pessoas que esperavam o retorno da criança.",
        "O foguete seguiu seu caminho tranquilo. {nome} prometeu guardar aquela imagem para contar, um dia, como nossa casa era bonita vista de longe."
      ],
      "artDirection": "Child gazing at luminous Earth through spacecraft window, reflected blue planet on face, warm interior"
    },
    {
      "title": "Um amigo na Lua",
      "paragraphs": [
        "A poeira lunar brilhava como açúcar sob as botas de {nome}. Entre duas pedras, um barulhinho interrompeu o silêncio: era um pequeno robô com a antena torta.",
        "Ele havia perdido o sinal de casa e não sabia para onde ir. A criança se ajoelhou ao seu lado, ouviu sua história e ofereceu uma mão amiga.",
        "O robô acendeu os olhos de felicidade. Mesmo num lugar tão distante, {nome} percebeu que ninguém precisava enfrentar a tristeza sozinho."
      ],
      "artDirection": "Moon valley, child kneeling beside expressive little lost robot, silver dust, distant Earth, rim light"
    },
    {
      "title": "O mapa luminoso",
      "paragraphs": [
        "O robô abriu um compartimento e revelou um mapa que flutuava no ar. Pontos dourados formavam caminhos entre crateras e estrelas distantes.",
        "{nome} acompanhou as luzes com o dedo, procurando uma rota segura. Quando uma seta se apagou, os dois juntaram suas ideias para descobrir outra direção.",
        "O mapa voltou a brilhar. A criança riu ao perceber que duas cabeças curiosas podiam transformar uma dificuldade em uma nova descoberta."
      ],
      "artDirection": "Child and robot reading a luminous constellation map on lunar ridge, layered craters"
    },
    {
      "title": "A chuva de estrelas",
      "paragraphs": [
        "Pequenos meteoros riscaram o céu em longas fitas de luz. O robô tremeu, e {nome} também sentiu um friozinho na barriga.",
        "Em vez de correr sem pensar, a criança procurou abrigo entre as rochas e segurou a mão metálica do amigo. Juntos, esperaram a chuva passar.",
        "Quando o último brilho desapareceu, os dois respiraram aliviados. Coragem, descobriu {nome}, não era deixar de sentir medo, mas cuidar de alguém mesmo assim."
      ],
      "artDirection": "Sheltered child and robot watching harmless distant meteor shower from rocky alcove, expressive reassuring gesture"
    },
    {
      "title": "A estação das luzes",
      "paragraphs": [
        "Depois de uma longa caminhada, uma estação espacial surgiu no horizonte, redonda e iluminada como uma cidade de lanternas.",
        "{nome} apertou o botão de comunicação. Do outro lado, vozes animadas responderam, e as portas se abriram para receber os viajantes.",
        "O robô saltitou de alegria. A criança sorriu ao reconhecer que o caminho difícil tinha valido cada passo."
      ],
      "artDirection": "Large welcoming orbital station, child and robot approaching illuminated entrance, wide cinematic establishing shot"
    },
    {
      "title": "O abraço de metal",
      "paragraphs": [
        "Na estação, outros robôs correram para abraçar o pequeno viajante. Suas luzes piscavam como corações felizes, enchendo o salão de cores.",
        "{nome} observou aquele reencontro com os olhos brilhando. O amigo ofereceu uma estrelinha dourada como agradecimento por não ter sido abandonado.",
        "A criança aceitou o presente com carinho. Algumas lembranças cabem na palma da mão, mas ocupam um espaço enorme dentro da gente."
      ],
      "artDirection": "Joyful reunion of friendly robots in warm station hall, child receiving small golden star"
    },
    {
      "title": "O caminho de volta",
      "paragraphs": [
        "Era hora de regressar. O foguete atravessou nuvens de poeira cósmica, enquanto {nome} segurava a estrelinha e pensava nas histórias que contaria.",
        "A Lua foi ficando distante e a Terra cresceu na janela. O coração, antes cheio de perguntas, agora estava cheio de lembranças.",
        "Quando o jardim apareceu novamente, a criança soube que nenhuma estrela era tão acolhedora quanto a luz acesa de casa."
      ],
      "artDirection": "Rocket returning toward Earth at sunrise, child holding golden keepsake in cabin"
    },
    {
      "title": "A luz que ficou",
      "paragraphs": [
        "{nome} correu para os braços de quem esperava no jardim. As palavras saíam depressa, misturadas a risadas e ao brilho dos olhos.",
        "A estrelinha ganhou um lugar especial perto da cama. Toda noite, ela lembraria o robô, a Lua e a coragem encontrada no caminho.",
        "E, quando o sono chegou, {nome} entendeu que a amizade podia atravessar o universo inteiro — e ainda caber num abraço."
      ],
      "artDirection": "Warm home garden reunion under dawn light, child showing golden star, intimate family-friendly scene"
    }
  ],
  "dinossauros": [
    {
      "title": "O segredo da folha dourada",
      "paragraphs": [
        "Numa manhã de sol, {nome} encontrou uma folha dourada entre as raízes de uma árvore. Debaixo dela havia um mapa desenhado com pegadas enormes.",
        "O caminho terminava num vale escondido, onde as montanhas pareciam dormir abraçadas. A curiosidade falou mais alto, e a criança decidiu investigar.",
        "Com o mapa protegido entre as mãos, {nome} deu o primeiro passo. Às vezes, as maiores aventuras começam com um detalhe que quase ninguém percebe."
      ],
      "artDirection": "Child discovering golden leaf and antique map under enormous forest tree, morning shafts of sunlight"
    },
    {
      "title": "A floresta dos gigantes",
      "paragraphs": [
        "As samambaias eram maiores que guarda-chuvas, e as árvores estendiam seus galhos até tocar as nuvens. {nome} caminhava devagar, ouvindo o canto dos pássaros.",
        "Pegadas arredondadas surgiram na terra úmida. Cada uma guardava um pequeno espelho de água, onde o céu se refletia.",
        "A criança seguiu os sinais com cuidado, encantada com aquele mundo antigo que parecia despertar a cada passo."
      ],
      "artDirection": "Child following giant footprints through lush prehistoric forest, ferns, soft mist and butterflies"
    },
    {
      "title": "O pequeno dinossauro",
      "paragraphs": [
        "Entre as folhas apareceu um focinho verde, seguido de dois olhos curiosos. Era um dinossauro pequeno, que soltou um suspiro tímido ao ver {nome}.",
        "A criança estendeu a mão sem pressa. O bichinho aproximou a cabeça e aceitou uma folha macia, como quem encontra um amigo pela primeira vez.",
        "Logo os dois estavam sorrindo. O vale, que antes parecia imenso e desconhecido, tornou-se um lugar um pouco mais familiar."
      ],
      "artDirection": "Friendly baby green dinosaur cautiously approaching child in fern clearing, tender eye contact"
    },
    {
      "title": "Uma família distante",
      "paragraphs": [
        "O dinossaurinho olhou para as montanhas e soltou um chamado baixinho. {nome} percebeu que ele procurava sua família e não sabia voltar.",
        "A criança abriu o mapa sobre uma pedra e mostrou as pegadas que havia encontrado. O pequeno amigo encostou o focinho no papel, esperançoso.",
        "Juntos decidiram seguir a trilha. {nome} sabia como era bom ter alguém por perto quando a saudade apertava."
      ],
      "artDirection": "Child comforting baby dinosaur and studying map, distant mountain silhouettes"
    },
    {
      "title": "O rio das pedras",
      "paragraphs": [
        "Um rio transparente atravessava o caminho, cantando entre pedras redondas. O dinossaurinho hesitou diante da água que corria depressa.",
        "{nome} encontrou uma passagem rasa e mostrou onde apoiar os pés. A cada pedra, a criança esperava o amigo avançar no próprio ritmo.",
        "Quando alcançaram a outra margem, os dois celebraram. A pressa não era importante; o que importava era chegarem juntos."
      ],
      "artDirection": "Child guiding small dinosaur across shallow river stepping stones, reflections, golden light"
    },
    {
      "title": "A caverna dos ecos",
      "paragraphs": [
        "Nuvens escuras trouxeram uma chuva repentina. {nome} encontrou uma caverna protegida, onde gotas brilhavam nas paredes como cristais.",
        "O dinossaurinho se encolheu ao ouvir o trovão. A criança começou a contar uma história divertida, até que o medo deu lugar a pequenas risadas.",
        "A chuva passou, deixando o vale perfumado. Os amigos saíram do abrigo sabendo que a companhia tornava até as tempestades mais leves."
      ],
      "artDirection": "Cozy sheltered cave, child comforting dinosaur during rain, crystal reflections and warm bounce light"
    },
    {
      "title": "A trilha das borboletas",
      "paragraphs": [
        "Borboletas amarelas pousaram perto da entrada da caverna e levantaram voo em direção a uma colina. {nome} percebeu novas pegadas entre as flores.",
        "O dinossaurinho correu alguns passos e esperou a criança. Do alto, era possível avistar um campo verde cercado de árvores gigantes.",
        "Um chamado familiar ecoou ao longe. Os dois se entreolharam, certos de que a busca estava chegando ao fim."
      ],
      "artDirection": "Child and dinosaur following golden butterflies across flower meadow toward distant herd"
    },
    {
      "title": "O reencontro no vale",
      "paragraphs": [
        "Uma grande dinossauro apareceu entre as árvores, seguida de outros membros da família. O pequeno amigo correu ao encontro deles, cheio de alegria.",
        "{nome} ficou perto, observando os focinhos se encostarem num abraço de um jeito muito especial. O vale inteiro parecia sorrir com aquele reencontro.",
        "A família aproximou-se da criança com gratidão. A amizade nascida entre samambaias tinha encontrado seu final mais bonito."
      ],
      "artDirection": "Gentle dinosaur family reunion, child nearby, warm afternoon light and layered forest"
    },
    {
      "title": "O presente da natureza",
      "paragraphs": [
        "Antes da despedida, o dinossaurinho trouxe uma folha dourada, parecida com aquela que iniciara a aventura. {nome} recebeu o presente com cuidado.",
        "A criança acariciou o amigo uma última vez e prometeu lembrar das pedras do rio, das borboletas e das risadas durante a chuva.",
        "O caminho de volta parecia mais curto. Quando carregamos uma lembrança feliz, até uma longa caminhada ganha um novo encanto."
      ],
      "artDirection": "Child receiving golden leaf from baby dinosaur, affectionate farewell, soft forest light"
    },
    {
      "title": "Um vale no coração",
      "paragraphs": [
        "Ao chegar em casa, {nome} guardou a folha entre as páginas de um livro. Seu brilho lembrava o sol que aquecia o vale dos gigantes.",
        "A criança contou cada detalhe da aventura, fazendo gestos enormes para mostrar o tamanho das árvores e imitando o chamado do pequeno amigo.",
        "Naquela noite, adormeceu com uma certeza: ser forte não era ser maior que todos, mas saber cuidar de quem precisava de ajuda."
      ],
      "artDirection": "Child at home sharing adventure with loved ones, golden leaf inside open book, warm evening"
    }
  ],
  "oceano": [
    {
      "title": "A concha que cantava",
      "paragraphs": [
        "À beira da praia, {nome} encontrou uma concha rosada que parecia guardar uma canção. Quando a aproximou do ouvido, ouviu um convite suave vindo do mar.",
        "As ondas desenharam um caminho brilhante na areia, e a brisa trouxe um perfume de aventura. A criança sorriu, imaginando os segredos escondidos sob a água.",
        "Um pequeno barco encantado surgiu junto à margem. {nome} entrou nele com a concha nas mãos, levando consigo a lembrança de todos os abraços de casa."
      ],
      "artDirection": "Child holding magical pink shell at sunrise beach, enchanted small boat and sparkling safe shallows"
    },
    {
      "title": "O barco de luz",
      "paragraphs": [
        "O barco deslizou sobre as ondas, deixando uma trilha dourada. Peixinhos saltavam ao redor, como se anunciassem a chegada de {nome}.",
        "Quando o mar ficou azul profundo, uma bolha luminosa envolveu a criança, permitindo respirar e visitar aquele mundo mágico com tranquilidade.",
        "A embarcação mergulhou suavemente, e {nome} viu um universo de cores se abrir diante de seus olhos."
      ],
      "artDirection": "Magical boat transforming into transparent protective bubble underwater, child marveling at schools of fish"
    },
    {
      "title": "O jardim de corais",
      "paragraphs": [
        "Corais de muitas cores cresciam como flores de um jardim secreto. {nome} viu estrelas-do-mar descansando sobre pedras e peixes passando entre pequenos arcos naturais.",
        "Uma baleia gentil aproximou-se devagar, com olhos tranquilos e um sorriso que parecia acolher todo o oceano. A criança acenou, encantada.",
        "A baleia indicou um caminho entre os corais. Juntas, começaram a explorar o reino onde até a luz parecia dançar."
      ],
      "artDirection": "Child in magical breathing bubble meeting friendly whale among rich colorful coral garden"
    },
    {
      "title": "A tartaruga perdida",
      "paragraphs": [
        "Perto de uma rocha azul, uma tartaruga procurava algo entre as algas. {nome} percebeu que ela estava triste e aproximou-se com delicadeza.",
        "A pequena viajante havia se afastado de seus amigos e já não reconhecia o caminho. A criança ouviu sua história, enquanto a baleia esperava pacientemente.",
        "{nome} prometeu ajudar. Naquele reino tão vasto, uma voz amiga podia fazer a diferença entre sentir solidão e encontrar esperança."
      ],
      "artDirection": "Child and whale comforting small sea turtle beside blue rocks and flowing seaweed"
    },
    {
      "title": "A dança dos peixinhos",
      "paragraphs": [
        "Um grupo de peixes dourados nadou em círculos, formando desenhos que mudavam a cada movimento. {nome} observou que todos seguiam a mesma corrente suave.",
        "A tartaruga reconheceu as cores de um recife próximo de casa. Os amigos seguiram os peixinhos, passando por jardins de algas que balançavam como cortinas.",
        "A criança riu ao ver as bolhas subirem. A aventura começava a mostrar que prestar atenção às pequenas coisas podia revelar grandes caminhos."
      ],
      "artDirection": "Child turtle and whale following a school of golden fish through layered kelp forest"
    },
    {
      "title": "A travessia azul",
      "paragraphs": [
        "Uma corrente mais forte atravessava o caminho entre dois recifes. A baleia mostrou uma passagem tranquila, protegida por grandes rochas arredondadas.",
        "{nome} acompanhou a tartaruga bem de perto, sem deixá-la para trás. A luz do sol atravessava a água em longas fitas douradas.",
        "Quando chegaram ao outro lado, a tartaruga girou de alegria. A criança percebeu que atravessar um desafio era mais fácil com amigos de confiança."
      ],
      "artDirection": "Gentle safe passage between underwater reefs, child encouraging turtle, whale guiding, god rays"
    },
    {
      "title": "O palácio de pérolas",
      "paragraphs": [
        "Um palácio de conchas surgiu entre colunas de coral, iluminado por pequenas pérolas. {nome} ficou maravilhado com os detalhes daquele lugar.",
        "Os habitantes do reino receberam os visitantes com uma dança de luzes. Uma concha enorme revelou uma pérola que brilhava como a Lua.",
        "A criança agradeceu a recepção, mas lembrou que ainda faltava encontrar os amigos da tartaruga. Havia um tesouro mais importante esperando por eles."
      ],
      "artDirection": "Grand underwater shell palace, luminous pearls, child and friends welcomed by colorful sea creatures"
    },
    {
      "title": "A festa do reencontro",
      "paragraphs": [
        "Ao chegarem a um recife florido, outras tartarugas nadaram ao encontro da pequena viajante. Ela reconheceu os amigos e correu para junto deles.",
        "{nome} observou a alegria daquele encontro, enquanto a baleia fazia uma volta tranquila ao redor do grupo. Pequenas bolhas pareciam confetes.",
        "A criança recebeu uma conchinha de agradecimento. A felicidade dos amigos era a lembrança mais preciosa daquela viagem."
      ],
      "artDirection": "Turtle friends reunion among flowering coral, child smiling, festive bubbles and gentle whale"
    },
    {
      "title": "A praia de sempre",
      "paragraphs": [
        "A baleia acompanhou {nome} até o barco encantado. Antes de partir, a criança acenou para os peixes, as tartarugas e os jardins de coral.",
        "A superfície do mar voltou a brilhar, e o barco deslizou na direção da praia. A concha cantava baixinho, como uma despedida carinhosa.",
        "Quando os pés tocaram a areia, {nome} reconheceu o perfume familiar da brisa e sorriu por estar de volta."
      ],
      "artDirection": "Child returning to beach aboard magic boat, whale waving farewell beneath sunlit water"
    },
    {
      "title": "O tesouro que não se perde",
      "paragraphs": [
        "Em casa, {nome} colocou a concha perto da janela. O som suave do mar parecia trazer de volta cada encontro e cada descoberta.",
        "Ao contar a aventura, a criança lembrou que nenhuma pérola tinha sido tão bonita quanto a alegria da tartaruga ao reencontrar seus amigos.",
        "E guardou aquela lição como um segredo do oceano: o carinho que oferecemos aos outros continua brilhando, mesmo depois que a aventura termina."
      ],
      "artDirection": "Child sharing shell and memories at cozy home window overlooking sea, warm sunset"
    }
  ],
  "castelo": [
    {
      "title": "Um sonho entre as nuvens",
      "paragraphs": [
        "Na quietude da noite, {nome} sonhou com um castelo suspenso entre nuvens cor de pêssego. Suas torres brilhavam como lanternas, e uma bandeira dourada dançava ao vento.",
        "Ao despertar, encontrou sobre a janela uma pequena estrela de papel. Dentro dela havia um convite escrito com letras delicadas, chamando a criança para uma aventura.",
        "{nome} sorriu e guardou a estrela junto ao coração. Nunca imaginara que um sonho pudesse encontrar o caminho até o mundo de verdade."
      ],
      "artDirection": "Child discovering golden paper star invitation by bedroom window, floating castle beyond dawn clouds"
    },
    {
      "title": "A carta dourada",
      "paragraphs": [
        "O convite mostrava uma escadaria que apareceria quando o sol tocasse as primeiras nuvens. {nome} foi até o jardim e viu degraus luminosos nascerem entre as flores.",
        "Cada degrau parecia firme como uma pedra e leve como um suspiro. A criança subiu com cuidado, observando as árvores ficarem pequenas.",
        "No alto, o céu ganhou tons de rosa e dourado. {nome} sentiu que estava entrando numa história que até então só existia na imaginação."
      ],
      "artDirection": "Child climbing magical luminous staircase from flower garden into pastel clouds, sunrise"
    },
    {
      "title": "O caminho das flores",
      "paragraphs": [
        "Uma trilha de flores douradas atravessava um jardim suspenso. {nome} caminhou entre pétalas que se abriam ao ouvir seus passos.",
        "Pequenas borboletas pareciam carregar pedacinhos de sol nas asas. Elas voaram à frente, indicando uma passagem entre árvores de folhas prateadas.",
        "A criança seguiu o caminho com entusiasmo. A cada nova curva, o castelo parecia mais perto, e o mundo mais cheio de encanto."
      ],
      "artDirection": "Floating garden, child walking along golden flowers and silver-leaf trees, butterflies"
    },
    {
      "title": "O jardim encantado",
      "paragraphs": [
        "No centro do jardim havia uma fonte que refletia as estrelas, mesmo durante o dia. {nome} aproximou-se e viu pequenas luzes dançarem sobre a água.",
        "Uma borboleta pousou na mão da criança e logo voou em direção a um bosque escondido. De lá veio um som baixinho, diferente do canto dos pássaros.",
        "{nome} decidiu descobrir de onde vinha aquele chamado. A curiosidade, acompanhada de gentileza, abriu mais uma porta da aventura."
      ],
      "artDirection": "Child beside enchanted fountain with star reflections, butterfly leading to secret grove"
    },
    {
      "title": "O unicórnio perdido",
      "paragraphs": [
        "Entre as árvores apareceu um unicórnio de crina macia, com um brilho tímido no chifre. Ele havia perdido o caminho para o castelo e estava preocupado.",
        "{nome} aproximou-se devagar, oferecendo uma flor do jardim. O unicórnio ergueu a cabeça, e seu olhar se tornou um pouco mais alegre.",
        "A criança prometeu acompanhá-lo. Nenhuma aventura precisava ser vivida sozinho quando havia espaço para a amizade."
      ],
      "artDirection": "Child offering flower to gentle lost unicorn in enchanted grove, tender expressions"
    },
    {
      "title": "A ponte das nuvens",
      "paragraphs": [
        "Uma ponte de luz ligava o bosque às torres do castelo. O unicórnio hesitou ao ver as nuvens deslizando abaixo, e {nome} percebeu seu receio.",
        "A criança caminhou ao lado dele, seguindo as estrelas que marcavam o caminho seguro. Juntos, avançaram sem pressa até a outra margem.",
        "Ao alcançar as portas do reino, os dois sorriram. A coragem havia crescido silenciosamente, passo por passo, entre as nuvens."
      ],
      "artDirection": "Child and unicorn crossing solid magical cloud bridge toward distant castle, soft golden rays"
    },
    {
      "title": "O salão das luzes",
      "paragraphs": [
        "As portas do castelo se abriram para um salão de janelas altas, onde lanternas flutuavam como pequenas luas. Uma rainha gentil veio receber os viajantes.",
        "{nome} contou como havia encontrado o unicórnio e acompanhado o amigo até ali. A rainha ouviu com atenção, sorrindo a cada detalhe.",
        "Então explicou que a verdadeira nobreza não vinha de uma coroa, mas dos gestos de bondade que tornam o mundo mais acolhedor."
      ],
      "artDirection": "Welcoming queen in luminous castle hall, child and unicorn, elegant windows and floating lanterns"
    },
    {
      "title": "Uma festa de gentileza",
      "paragraphs": [
        "Músicos tocaram uma melodia suave, e o salão se encheu de flores, fitas e risadas. {nome} dançou com os novos amigos, celebrando o reencontro.",
        "O unicórnio caminhava feliz entre as mesas, e cada pessoa do reino trazia uma pequena lembrança de carinho. A criança sentiu-se verdadeiramente acolhida.",
        "A festa não celebrava apenas a chegada de um visitante. Celebrava o poder de uma mão estendida na hora em que alguém mais precisa."
      ],
      "artDirection": "Festive castle ballroom, child dancing with friends and unicorn, ribbons, flowers, warm cinematic light"
    },
    {
      "title": "A estrela do reino",
      "paragraphs": [
        "Antes da despedida, a rainha entregou a {nome} uma estrela dourada, pequena o bastante para caber na mão. Ela brilhava com uma luz tranquila.",
        "A criança agradeceu e abraçou o unicórnio, prometendo guardar as lembranças do jardim e da ponte. Os amigos acenaram enquanto a escadaria aparecia.",
        "Com a estrela protegida junto ao peito, {nome} iniciou a volta, levando um pouco da magia daquele reino para casa."
      ],
      "artDirection": "Child receiving small golden star from queen, unicorn farewell at castle balcony"
    },
    {
      "title": "A magia dentro de casa",
      "paragraphs": [
        "Quando {nome} voltou ao jardim, a luz da tarde iluminava as flores conhecidas. A estrela ainda brilhava, lembrando que a aventura havia deixado algo especial.",
        "A criança contou a história a quem esperava em casa, descrevendo o castelo, as borboletas e o amigo de crina macia. Cada abraço parecia ainda mais precioso.",
        "Naquela noite, {nome} adormeceu sabendo que a magia não mora apenas nas nuvens. Ela também nasce da gentileza que escolhemos oferecer todos os dias."
      ],
      "artDirection": "Child returning to loving home garden, holding star, cozy golden twilight"
    }
  ]
};
export const previewPageIndices: Record<string, readonly [number,number,number]> = {espaco:[1,3,6],dinossauros:[2,4,7],oceano:[2,3,6],castelo:[0,5,6]};
export const personalizeStory = (text: string, name: string) => text.replaceAll("{nome}",name.trim()||"Seu pequeno");
