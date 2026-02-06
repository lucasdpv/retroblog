import React from 'react';
import { NEWS_DATA, NewsItem } from '@/feature/news/data/news.mock';

const BentoGridItem = ({ 
  className, 
  children 
}: { 
  className?: string, 
  children: React.ReactNode 
}) => (
  <div className={`bg-white dark:bg-snes-dark-card border-2 border-transparent hover:border-black dark:hover:border-snes-purple-light rounded-2xl overflow-hidden transition-all duration-300 shadow-md hover:shadow-xl ${className}`}>
    {children}
  </div>
);

const NewsCardLarge = ({ item }: { item: NewsItem }) => (
  <div className="relative h-full text-white group cursor-pointer">
    <div className="absolute inset-0">
      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent"></div>
    </div>
    <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
      <span className="inline-block px-2 py-1 bg-snes-red text-white text-[10px] font-bold uppercase tracking-widest rounded mb-3 w-fit">
        {item.tag || 'Destaque'}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold font-modern leading-tight mb-2 group-hover:text-snes-purple-light transition-colors">
        {item.title}
      </h2>
      <p className="text-gray-300 line-clamp-2 max-w-xl">{item.summary}</p>
    </div>
  </div>
);

const ReleaseCard = ({ item }: { item: NewsItem }) => (
  <div className="h-full p-6 bg-snes-light-card dark:bg-snes-dark-card border border-snes-border rounded-2xl flex flex-col justify-center items-center text-center group cursor-pointer transition-all hover:border-snes-purple">
    <span className="text-4xl mb-3">📅</span>
    <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200 group-hover:text-snes-purple transition-colors">{item.title}</h3>
    <p className="text-sm text-gray-500 mt-2">{item.summary}</p>
    <div className="mt-4 px-3 py-1 bg-snes-purple/10 text-snes-purple text-xs font-bold uppercase rounded-full">
      {item.date}
    </div>
  </div>
);

const NewsListCompact = ({ items, title }: { items: NewsItem[], title: string }) => (
  <div className="p-6 h-full flex flex-col">
    <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-2">
      <span className="w-2 h-2 bg-snes-purple rounded-full"></span>
      {title}
    </h3>
    <div className="flex-1 overflow-y-auto pr-2 space-y-4 no-scrollbar">
      {items.map(item => (
        <div key={item.id} className="group cursor-pointer border-b border-gray-100 dark:border-white/5 pb-3">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] font-bold text-snes-blue uppercase">{item.tag}</span>
            <span className="text-[10px] text-gray-400">{item.date}</span>
          </div>
          <h4 className="font-bold text-gray-800 dark:text-gray-200 group-hover:text-snes-purple transition-colors text-sm">
            {item.title}
          </h4>
        </div>
      ))}
    </div>
    <button className="mt-4 w-full py-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors">
      Ver Todos
    </button>
  </div>
);

const NewsImageCard = ({ item }: { item: NewsItem }) => (
  <div className="relative h-full group cursor-pointer">
       <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
       <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
       <div className="absolute bottom-0 left-0 p-4">
         <span className="text-[10px] font-bold text-white/80 uppercase">{item.tag}</span>
         <h3 className="text-lg font-bold text-white leading-tight mt-1">{item.title}</h3>
       </div>
  </div>
);

const DiscussionCard = ({ item }: { item: NewsItem }) => (
  <div className="h-full p-6 bg-linear-to-br from-snes-purple to-snes-usa-purple text-white flex flex-col justify-between cursor-pointer group">
    <div>
      <div className="flex items-center gap-2 mb-4 opacity-80">
        <span className="text-xs font-bold uppercase tracking-widest">Comunidade</span>
      </div>
      <h3 className="text-xl font-bold mb-2 group-hover:underline decoration-2 underline-offset-4">{item.title}</h3>
      <p className="text-white/80 text-sm line-clamp-3">{item.summary}</p>
    </div>
    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest mt-4">
      <span>{item.date}</span>
      <span className="bg-white/20 px-3 py-1 rounded-full group-hover:bg-white/30 transition-colors">Participar</span>
    </div>
  </div>
);

export function NewsPage() {
  const [activeFilter, setActiveFilter] = React.useState('All');

  // Helper to check if a news item matches the current filter
  const matchesFilter = (item: NewsItem) => {
    if (activeFilter === 'All') return true;
    
    // Normalize for easier matching
    const tag = item.tag?.toLowerCase() || '';
    const filter = activeFilter.toLowerCase(); // 'hardware', 'retro', 'indie'

    if (filter === 'hardware') return ['hardware', 'tech', 'console', 'trailer'].some(t => tag.includes(t));
    if (filter === 'retro') return ['retro', 'romhack', 'patch', 'snes', 'sega', 'video'].some(t => tag.includes(t));
    if (filter === 'indie') return ['indie', 'homebrew', 'fan'].some(t => tag.includes(t));
    
    return tag.includes(filter);
  };

  // 1. Get filtered list
  const filteredNews = NEWS_DATA.filter(matchesFilter);

  // 2. Distribute content to slots intelligently
  // We prefer the original "structural" categories if available in the filtered list
  // If not, we fall back to filling slots with whatever we have to keep the grid alive

  // Headline: Prefer a 'headline' or 'tech' item from the filtered list, otherwise valid image item
  let headline = filteredNews.find(n => n.category === 'headline');
  if (!headline && filteredNews.length > 0) {
    headline = filteredNews.find(n => n.imageUrl) || filteredNews[0];
  }

  // Tech: Prefer 'tech' category, else any item with image that isn't the headline
  let techNews = filteredNews.find(n => n.category === 'tech' && n.id !== headline?.id);
  if (!techNews && filteredNews.length > 0) {
     techNews = filteredNews.find(n => n.imageUrl && n.id !== headline?.id);
  }

  // Discussion: Prefer 'discussion', else just another item
  let discussion = filteredNews.find(n => n.category === 'discussion' && n.id !== headline?.id && n.id !== techNews?.id);
  
  // Release: Prefer 'release'
  let release = filteredNews.find(n => n.category === 'release' && n.id !== headline?.id && n.id !== techNews?.id && n.id !== discussion?.id);

  // Quick List: All remaining items that aren't used above
  const usedIds = [headline?.id, techNews?.id, discussion?.id, release?.id].filter(Boolean);
  const quickNews = filteredNews.filter(n => !usedIds.includes(n.id));


  return (
    <div className="container-page max-w-7xl px-4 py-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <h1 className="text-4xl md:text-5xl font-pixel text-left text-gray-900 dark:text-white">
          NEWS FEED <span className="text-snes-purple animate-pulse">_</span>
        </h1>
        <div className="flex flex-wrap justify-center space-x-2">
           {['All', 'Hardware', 'Retro', 'Indie'].map(filter => (
             <button 
                key={filter} 
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-widest transition-all mb-2 md:mb-0
                  ${activeFilter === filter 
                    ? 'bg-snes-purple border-snes-purple text-white shadow-lg scale-105' 
                    : 'border-gray-200 dark:border-white/10 text-gray-500 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:border-transparent'
                  }`}
             >
               {filter}
             </button>
           ))}
        </div>
      </div>

      {filteredNews.length === 0 ? (
        <div className="h-[400px] flex flex-col items-center justify-center text-gray-400">
           <span className="text-6xl mb-4">👾</span>
           <p className="font-pixel text-xl">NO DATA FOUND FOR {activeFilter.toUpperCase()}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto md:grid-rows-2 gap-4 h-auto md:h-[600px]">
            {/* Main Headline - Large Square */}
            {headline && (
              <BentoGridItem className="md:col-span-2 md:row-span-2 min-h-[300px]">
                <NewsCardLarge item={headline} />
              </BentoGridItem>
            )}

            {/* Quick News Feed - Tall Vertical */}
            <BentoGridItem className="md:col-span-1 md:row-span-2 min-h-[300px]">
              <NewsListCompact items={quickNews} title={activeFilter === 'All' ? "Retro Radar" : `${activeFilter} Updates`} />
            </BentoGridItem>

            {/* Tech/Visual News - Small Square */}
            {techNews && (
              <BentoGridItem className="md:col-span-1 md:row-span-1 min-h-[200px]">
                <NewsImageCard item={techNews} />
              </BentoGridItem>
            )}

            {/* Discussion/Community - Small Square */}
            {discussion ? (
              <BentoGridItem className="md:col-span-1 md:row-span-1 min-h-[200px]">
                <DiscussionCard item={discussion} />
              </BentoGridItem>
            ) : (
               /* Fallback filler if no discussion item matches filter, just to keep grid nice if we have enough items */
               quickNews.length > 3 && (
                 <BentoGridItem className="md:col-span-1 md:row-span-1 min-h-[200px]">
                    <div className="p-6 h-full flex items-center justify-center bg-snes-purple/5">
                      <p className="text-xs text-center font-bold uppercase text-snes-purple line-clamp-3">
                        {quickNews[quickNews.length - 1].title}
                      </p>
                    </div>
                 </BentoGridItem>
               )
            )}
          </div>

          {/* Secondary Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {release && (
              <BentoGridItem className="md:col-span-1">
                <ReleaseCard item={release} />
              </BentoGridItem>
            )}
              <div className="md:col-span-2 p-4 bg-gray-100 dark:bg-white/5 rounded-2xl flex items-center justify-center text-gray-500 uppercase text-xs font-bold tracking-widest">
                Showing {filteredNews.length} results for {activeFilter}
              </div>
          </div>
        </>
      )}
    </div>
  );
}
