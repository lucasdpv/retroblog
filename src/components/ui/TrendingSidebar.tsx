import { Post } from '@/feature/posts/data/posts.mock';

interface TrendingSidebarProps {
    posts: Post[];
    onPostClick: (post: Post) => void;
}

export const TrendingSidebar = ({ posts, onPostClick }: TrendingSidebarProps) => {
    // Sort by likes for trending
    const trendingPosts = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 5);

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-6 border-b-4 border-black pb-2">
                 <h2 className="text-2xl font-pixel uppercase italic text-black dark:text-white">
                    Top Trending
                </h2>
            </div>
           
            <div className="space-y-4">
                {trendingPosts.map((post, index) => (
                    <div 
                        key={post.id} 
                        className="group flex items-start space-x-4 cursor-pointer hover:bg-white/50 dark:hover:bg-white/5 p-2 rounded-xl transition-colors"
                        onClick={() => onPostClick(post)}
                    >
                        <div className={`
                            font-pixel text-3xl font-bold leading-none
                            ${index === 0 ? 'text-snes-red' : ''}
                            ${index === 1 ? 'text-snes-yellow' : ''}
                            ${index === 2 ? 'text-snes-blue' : ''}
                            ${index > 2 ? 'text-gray-300' : ''}
                        `}>
                            #{index + 1}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-xs uppercase leading-tight text-gray-800 dark:text-gray-200 group-hover:text-snes-purple transition-colors mb-1">
                                {post.title}
                            </h3>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                                {post.likes} Likes
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-snes-purple/10 rounded-xl p-4 border-2 border-dashed border-snes-purple/30 mt-8 text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-snes-purple mb-2">Publicidade</p>
                <div className="h-32 bg-snes-purple/5 flex items-center justify-center rounded-lg">
                    <span className="font-pixel text-gray-400">Retro Ad Space</span>
                </div>
            </div>
        </div>
    );
};
