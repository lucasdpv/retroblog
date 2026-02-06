export type NewsCategory = 'headline' | 'quick' | 'release' | 'discussion' | 'tech';

export interface NewsItem {
  id: number;
  title: string;
  summary?: string;
  category: NewsCategory;
  date: string;
  imageUrl?: string;
  author?: string;
  tag?: string;
}

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: "SEGA anuncia novo console mini para 2026",
    summary: "Rumores confirmados: o Dreamcast Mini está finalmente em produção com 20 jogos na memória e suporte a online.",
    category: 'headline',
    date: "Hoje",
    imageUrl: "https://images.unsplash.com/photo-1592506821360-1e5f8f553C0d?q=80&w=1000&auto=format&fit=crop",
    tag: "Hardware",
    author: "RetroMaster"
  },
  {
    id: 2,
    title: "Update de Chrono Trigger no Steam corrige fontes",
    category: 'quick',
    date: "2h atrás",
    tag: "Patch"
  },
  {
    id: 3,
    title: "Fans traduzem RPG obscuro do SNES",
    category: 'quick',
    date: "5h atrás",
    tag: "Romhack"
  },
  {
    id: 4,
    title: "Metal Gear Solid 3 Remake: Novo Trailer",
    summary: "Konami revela gameplay impressionante rodando na Unreal Engine 5. A fidelidade visual é de cair o queixo.",
    category: 'tech',
    date: "Ontem",
    imageUrl: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop",
    tag: "Trailer"
  },
  {
    id: 5,
    title: "Lançamentos da Semana",
    summary: "Confira o que chega para as plataformas retro e modernas esta semana.",
    category: 'release',
    date: "Semanal",
    tag: "Agenda"
  },
  {
    id: 6,
    title: "Qual o melhor controle de luta?",
    summary: "A comunidade discute: Arcade Stick vs D-Pad do Saturno. Deixe sua opinião!",
    category: 'discussion',
    date: "12h atrás",
    tag: "Enquete"
  },
  {
    id: 7,
    title: "Documentário sobre a queda da Atari",
    category: 'quick',
    date: "1 dia atrás",
    tag: "Video"
  }
];
