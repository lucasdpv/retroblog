import { BREAKING_NEWS } from '@/feature/posts/data/posts.mock';

interface NewsTickerProps {
    news?: string[];
}

export const NewsTicker = ({ news = BREAKING_NEWS }: NewsTickerProps) => {
    // Determine content to show: props > mock
    const activeNews = news.length > 0 ? news : BREAKING_NEWS;

    if (activeNews.length === 0) return null;

    return (
        <div className="bg-black border-y border-snes-purple/20 overflow-hidden relative h-10 flex items-center">
            <div className="absolute left-0 z-10 bg-snes-red text-white px-3 h-full flex items-center font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-lg italic">
                Breaking News
            </div>
            <div className="whitespace-nowrap flex items-center animate-ticker pl-4">
                {/* Quadruple content to ensure it fills screen and loops smoothly when translating -50% */}
                {/* We map a larger set to guarantee width, and the CSS animation handles the slide of exactly 50% of the total width?? No. */}
                {/* For translateX(-50%) to work seamlessly, we need TWO exact copies of the sequence. */}
                {/* So we wrap them in a container that has 2 identical children? */}
                {/* Or simply render the list TWICE in this flex container, and animate the Container to -50%. */}
                
                {/* Set 1 */}
                <div className="flex items-center space-x-12 pr-12">
                    {activeNews.map((item, index) => (
                        <span key={`1-${index}`} className="text-white text-xs font-modern font-medium uppercase tracking-wide flex items-center space-x-2">
                            <span>{item}</span>
                            <span className="text-snes-purple opacity-50 text-[10px]">●</span>
                        </span>
                    ))}
                </div>

                {/* Set 2 (Identical Copy for seamless loop) */}
                <div className="flex items-center space-x-12 pr-12">
                    {activeNews.map((item, index) => (
                        <span key={`2-${index}`} className="text-white text-xs font-modern font-medium uppercase tracking-wide flex items-center space-x-2">
                            <span>{item}</span>
                            <span className="text-snes-purple opacity-50 text-[10px]">●</span>
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};
