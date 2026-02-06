import React, { useState, useEffect, useRef } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { Post } from '@/feature/posts/data/posts.mock';
import { Badge } from '@/components/ui/Badge';

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    posts: Post[];
    onResultClick: (post: Post) => void;
}

export const SearchOverlay = ({ isOpen, onClose, posts, onResultClick }: SearchOverlayProps) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Post[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    // Focus input when opened
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    // Close on Escape
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    // Search Logic
    useEffect(() => {
        if (query.trim() === '') {
            setResults([]);
            return;
        }
        const lowerQuery = query.toLowerCase();
        const filtered = posts.filter(post => 
            post.title.toLowerCase().includes(lowerQuery) || 
            post.category.toLowerCase().includes(lowerQuery) ||
            post.content.toLowerCase().includes(lowerQuery)
        ).slice(0, 5); // Limit results
        setResults(filtered);
    }, [query, posts]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center pt-24 px-4">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-snes-dark-bg/80 backdrop-blur-xl animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="relative w-full max-w-2xl bg-snes-dark-card border-2 border-snes-purple/50 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                
                {/* Search Header */}
                <div className="flex items-center p-6 border-b border-white/5">
                    <Search className="text-snes-purple mr-4" size={28} />
                    <input 
                        ref={inputRef}
                        type="text" 
                        placeholder="Buscar posts, reviews, notícias..." 
                        className="w-full bg-transparent text-xl md:text-2xl text-white font-bold placeholder:text-gray-600 outline-none"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button 
                        onClick={onClose}
                        className="ml-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Results List */}
                <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
                    {query === '' && (
                        <div className="p-12 text-center text-gray-500">
                            <p className="text-sm uppercase tracking-widest font-bold mb-2">Sugestões</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {['Retro', 'Nintendo', 'Review', 'Hardware'].map(tag => (
                                    <button 
                                        key={tag}
                                        onClick={() => setQuery(tag)}
                                        className="px-3 py-1 bg-white/5 hover:bg-snes-purple/20 rounded-full text-xs transition-colors"
                                    >
                                        #{tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {query !== '' && results.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            <p>Nenhum resultado encontrado para "{query}"</p>
                        </div>
                    )}

                    {results.map(post => (
                        <div 
                            key={post.id}
                            onClick={() => {
                                onResultClick(post);
                                onClose();
                            }}
                            className="flex items-center p-4 hover:bg-white/5 border-b border-white/5 cursor-pointer group transition-colors"
                        >
                            <img 
                                src={post.imageUrl} 
                                alt={post.title} 
                                className="w-16 h-12 object-cover rounded-lg mr-4 border border-white/10"
                            />
                            <div className="grow">
                                <div className="mb-1">
                                    <Badge>{post.category}</Badge>
                                </div>
                                <h4 className="text-white font-bold text-sm md:text-base group-hover:text-snes-purple-light transition-colors">
                                    {post.title}
                                </h4>
                            </div>
                            <ArrowRight className="text-gray-600 group-hover:text-snes-purple transition-colors" size={20} />
                        </div>
                    ))}
                </div>
                
                {/* Footer */}
                <div className="bg-snes-dark-bg/50 p-3 text-[10px] text-gray-500 text-right uppercase tracking-wider font-bold border-t border-white/5">
                    ESC para fechar
                </div>
            </div>
        </div>
    );
};
