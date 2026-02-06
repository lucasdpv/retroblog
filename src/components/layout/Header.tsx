import { useState } from 'react';
import { Gamepad2, Menu, X, Search, Settings, Plus } from 'lucide-react';
import { SearchOverlay } from '@/components/ui/SearchOverlay';
import { Post } from '@/feature/posts/data/posts.mock';
import { NewsTicker } from '@/components/ui/NewsTicker';

interface HeaderProps {
    onNavigate: (view: 'home' | 'post' | 'create' | 'about' | 'news') => void;
    posts: Post[];
    onPostSelect: (post: Post) => void;
    showTicker?: boolean;
    activeNews?: string[];
    onOpenNewsManager?: () => void;
}

export const Header = ({ 
    onNavigate, 
    activeView,
    posts, 
    onPostSelect, 
    showTicker = false,
    activeNews,
    onOpenNewsManager
}: HeaderProps & { activeView: string }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const nav = (view: 'home' | 'post' | 'create' | 'about' | 'news') => {
        onNavigate(view);
        setIsMenuOpen(false);
    };

    const isHome = activeView === 'home';

    return (
        <>
            <header className={`header-fixed bg-snes-dark-bg/95 transition-all duration-300 z-50 flex flex-col`}>
                <div className="header-inner relative border-b border-white/5 w-full shadow-sm">
                    {/* Brand */}
                    <div onClick={() => nav('home')} className="brand-link z-20 relative">
                        <div className="bg-snes-purple p-2 rounded-lg shadow-lg rotate-3 group-hover:rotate-0 transition-transform">
                            <Gamepad2 className="text-white" size={24} />
                        </div>
                        <h1 className="brand-text text-xl md:text-2xl tracking-tight">
                            Retro<span className="text-snes-purple-light">Blog</span>
                        </h1>
                    </div>

                    {/* Centered Nav (Desktop) */}
                    <nav className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center space-x-1 bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
                        <button onClick={() => nav('home')} className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'home' ? 'bg-white/10 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}>Início</button>
                        <button onClick={() => nav('news')} className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'news' ? 'bg-white/10 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}>News</button>
                        <button onClick={() => nav('create')} className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'create' ? 'bg-snes-purple text-white' : 'text-snes-purple-light hover:bg-snes-purple hover:text-white'}`}>Novo Post</button>
                    </nav>

                    {/* Actions */}
                    <div className="header-actions z-20 relative flex items-center gap-1">
                        {isHome && (
                            <>
                                <button 
                                    onClick={onOpenNewsManager}
                                    className="hidden md:flex btn-icon !bg-transparent !text-gray-400 hover:!text-white border border-transparent hover:border-white/10"
                                    title="Gerenciar Breaking News"
                                >
                                    <span className="sr-only">Settings</span>
                                    <Settings size={20} />
                                </button>
                                <button 
                                    onClick={() => setIsSearchOpen(true)}
                                    className="btn-icon !bg-transparent !text-gray-400 hover:!text-white border border-transparent hover:border-white/10"
                                >
                                    <span className="sr-only">Search</span>
                                    <Search size={20} />
                                </button>
                            </>
                        )}
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="btn-mobile-menu">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
                
                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="lg:hidden absolute top-full left-0 w-full bg-snes-dark-bg border-b-2 border-snes-purple/50 shadow-2xl animate-in slide-in-from-top-5 duration-200 p-6 flex flex-col space-y-4 z-40">
                         <button onClick={() => nav('home')} className="text-left py-3 px-4 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white font-bold uppercase tracking-widest transition-all flex items-center justify-between">
                            Início <span className="opacity-0 hover:opacity-100 text-snes-purple">→</span>
                        </button>
                        <button onClick={() => nav('news')} className="text-left py-3 px-4 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white font-bold uppercase tracking-widest transition-all flex items-center justify-between">
                            News <span className="opacity-0 hover:opacity-100 text-snes-purple">→</span>
                        </button>
                         <button onClick={() => nav('create')} className="text-left py-3 px-4 rounded-xl text-snes-purple-light hover:bg-snes-purple hover:text-white font-bold uppercase tracking-widest transition-all flex items-center justify-between">
                            Novo Post <Plus size={18} />
                        </button>

                        {/* Mobile Actions (Settings moved here for mobile) */}
                        <div className="pt-4 border-t border-white/10 flex items-center gap-4">
                             <button onClick={() => { onOpenNewsManager?.(); setIsMenuOpen(false); }} className="flex-1 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white flex items-center justify-center gap-2 border border-white/10 rounded-xl">
                                <Settings size={16} /> Configurar News
                             </button>
                        </div>
                    </div>
                )}

                {/* News Ticker Attached to Header */}
                {showTicker && (
                    <div className="w-full relative z-40 shadow-xl">
                        <NewsTicker news={activeNews} />
                    </div>
                )}
            </header>

            <SearchOverlay 
                isOpen={isSearchOpen} 
                onClose={() => setIsSearchOpen(false)}
                posts={posts}
                onResultClick={onPostSelect}
            />
        </>
    );
};
