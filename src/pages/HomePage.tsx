import { Post } from '@/feature/posts/data/posts.mock';
import { HeroCarousel } from '@/feature/posts/components/HeroCarousel';
import { PostCard } from '@/feature/posts/components/PostCard';
import { TrendingSidebar } from '@/components/ui/TrendingSidebar';

interface HomePageProps {
    posts: Post[];
    onPostClick: (post: Post) => void;
}

export const HomePage = ({ posts, onPostClick }: HomePageProps) => {
    // Feature the first 3 posts for carousel or highlights
    const featuredPosts = posts.slice(0, 3);
    const mainPosts = posts.slice(0, 1); // Big highlight
    const secondaryPosts = posts.slice(1); // Rest of the grid

    return (
        <div className="animate-in fade-in duration-700">
            
            <div className="container-page pt-4! md:pt-8! max-w-7xl! mx-auto px-4 md:px-8">
                {/* Hero Carousel */}
                <div className="mb-12">
                   <HeroCarousel posts={featuredPosts} onPostClick={onPostClick} />
                </div>

                {/* Main Content Area: Bento Grid + Sidebar */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
                    
                    {/* Left Column (Content) */}
                    <div className="lg:col-span-8 space-y-12">
                         
                         {/* Section Title */}
                         <div className="flex items-center justify-between border-b-4 border-black pb-2 mb-8">
                            <h2 className="text-3xl font-pixel uppercase italic text-black dark:text-white">
                                Latest Updates
                            </h2>
                         </div>

                         {/* Bento Grid */}
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* First Item: Big Feature (Span 2 cols) */}
                            {mainPosts.map(post => (
                                <PostCard 
                                    key={post.id} 
                                    post={post} 
                                    onClick={onPostClick}
                                    className="md:col-span-2 h-[400px]" 
                                />
                            ))}

                            {/* Secondary Items */}
                            {secondaryPosts.map(post => (
                                <PostCard 
                                    key={post.id} 
                                    post={post} 
                                    onClick={onPostClick} 
                                    className="h-[380px]"
                                />
                            ))}
                         </div>
                    </div>

                    {/* Right Column (Sidebar) */}
                    <div className="lg:col-span-4 sticky top-24">
                        <TrendingSidebar posts={posts} onPostClick={onPostClick} />
                    </div>

                </div>
            </div>
        </div>
    );
};
