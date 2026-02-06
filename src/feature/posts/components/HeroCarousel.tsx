import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

import { Post } from '@/feature/posts/data/posts.mock';

interface HeroCarouselProps {
    posts: Post[];
    onPostClick: (post: Post) => void;
}

export const HeroCarousel = ({ posts, onPostClick }: HeroCarouselProps) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % posts.length);
    }, [posts.length]);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? posts.length - 1 : prev - 1));
    };

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [isPaused, nextSlide]);

    return (
        <div 
            className="hero-container group"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="hero-card relative">
                {posts.map((post, idx) => (
                    <div
                        key={post.id}
                        onClick={() => onPostClick(post)}
                        className={`hero-slide absolute inset-0 transition-all duration-700 ease-in-out cursor-pointer ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                        <img src={post.imageUrl} className="w-full h-full object-cover" alt={post.title} />
                        <div className="hero-overlay">
                            <div className="mb-3">
                                <Badge variant="hero">{post.category}</Badge>
                            </div>
                            <h2 className="text-hero-title drop-shadow-lg max-w-3xl leading-tight hover:text-snes-purple-light transition-colors">{post.title}</h2>
                        </div>
                    </div>
                ))}

                {/* Navigation Arrows */}
                <button 
                    onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/30 hover:bg-snes-purple text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0"
                    aria-label="Anterior"
                >
                    <ArrowLeft size={24} />
                </button>
                
                <button 
                    onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/30 hover:bg-snes-purple text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0"
                    aria-label="Próximo"
                >
                    <ArrowRight size={24} />
                </button>

                {/* Carousel Indicators */}
                <div className="hero-indicators z-30 flex items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2">
                    {posts.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={(e) => { e.stopPropagation(); setCurrentSlide(idx); }}
                            className={`transition-all duration-300 rounded-full shadow-lg border border-black/20 ${
                                idx === currentSlide 
                                    ? 'w-8 h-2.5 bg-snes-purple-light' 
                                    : 'w-2.5 h-2.5 bg-white/50 hover:bg-white'
                            }`}
                            aria-label={`Ir para slide ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
