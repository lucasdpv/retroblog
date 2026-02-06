export interface Comment {
    user: string;
    text: string;
    date: string;
}

export type ContentBlock = 
    | { type: 'text'; value: string }
    | { type: 'image'; url: string; caption?: string }
    | { type: 'video'; url: string; caption?: string };

export interface Post {
    id: number;
    title: string;
    excerpt: string;
    content: string; // Legacy support
    contentBlocks?: ContentBlock[]; // New rich content
    author: string;
    date: string;
    category: string;
    likes: number;
    comments: Comment[];
    imageUrl: string;
}

export const INITIAL_POSTS: Post[] = [
    {
        id: 1,
        title: "A Estética Atemporal de Chrono Trigger",
        excerpt: "Como a colaboração entre Sakaguchi, Horii e Toriyama criou o RPG definitivo.",
        content: "Chrono Trigger não é apenas um jogo, é uma obra de arte da era 16-bits. A forma como o 'Dream Team' combinou viagens no tempo com um sistema de combate sem transições definiu o gênero. As cores vibrantes e a trilha sonora de Yasunori Mitsuda ainda ecoam como perfeição técnica e emocional. O design de personagens de Akira Toriyama trouxe uma vivacidade que poucos jogos daquela época conseguiram alcançar.",
        author: "Akira",
        date: "05 Fev 2026",
        category: "Retro", // Maps to Green usually or Purple
        likes: 124,
        comments: [
            { user: "Gamer90", text: "Melhor RPG de todos os tempos!", date: "Há 2h" },
            { user: "RetroLove", text: "Essa trilha sonora me faz chorar.", date: "Há 5h" }
        ],
        imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        title: "Nintendo Switch 2: Rumores Confirmados?",
        excerpt: "Novos vazamentos indicam tela de 8 polegadas e retrocompatibilidade total.",
        content: "A internet está em polvorosa com os últimos vazamentos sobre o sucessor do Switch. Fontes indicam poder similar ao PS4 Pro e docks magnéticos. Analisamos o que isso significa para o futuro da Big N.",
        author: "TechNinja",
        date: "06 Fev 2026",
        category: "Hardware", // Blue
        likes: 412,
        comments: [],
        imageUrl: "https://images.unsplash.com/photo-1612287232817-601d50692966?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        title: "Top 10 Jogos de SNES Esquecidos",
        excerpt: "Além de Mario e Zelda: as pérolas ocultas que você precisa jogar.",
        content: "Hagane, Terranigma, Demon's Crest. Você já jogou esses clássicos? Mergulhamos no catálogo obscuro do Super Nintendo para trazer recomendações que o tempo quase esqueceu.",
        author: "RetroMaster",
        date: "04 Fev 2026",
        category: "Listas", // Yellow
        likes: 89,
        comments: [],
        imageUrl: "https://images.unsplash.com/photo-1596956627065-4f4044ebdf76?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 4,
        title: "Review: Sea of Stars",
        excerpt: "Uma carta de amor aos JRPGs dos anos 90 que brilha por luz própria.",
        content: "Sea of Stars não é apenas nostalgia. É uma masterclass de game design moderno envelopado em pixel art deslumbrante.",
        author: "IndieFan",
        date: "02 Fev 2026",
        category: "Review", // Red
        likes: 210,
        comments: [],
        imageUrl: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 5,
        title: "Akihabara: O Coração Elétrico",
        excerpt: "Um guia pelas ruelas que guardam os tesouros mais raros do mundo.",
        content: "Caminhar por Akihabara é como entrar em uma cápsula do tempo...",
        author: "Kenji",
        date: "03 Fev 2026",
        category: "Cultura", // Purple
        likes: 156,
        comments: [],
        imageUrl: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 6,
        title: "A História dos Arcades no Brasil",
        excerpt: "De fichas de metal a simuladores modernos: a evolução dos fliperamas.",
        content: "Quem nunca gastou o troco do pão em fichas de Street Fighter II? Relembramos a era de ouro dos arcades brasileiros.",
        author: "OldSchool",
        date: "01 Fev 2026",
        category: "História", // Green
        likes: 305,
        comments: [],
        imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800"
    }
];

export const BREAKING_NEWS = [
    "🔥 Nintendo anuncia Direct para amanhã às 14h!",
    "👾 Mega Man X volta a ser tendência no Twitter.",
    "💿 Preço de jogos retrô sobe 200% em 2025.",
    "🕹️ Novo controle 8BitDo é compatível com tudo.",
    "👽 Vazou gameplay do novo jogo da SEGA."
];
