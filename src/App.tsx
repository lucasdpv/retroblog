import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { PostPage } from '@/pages/PostPage';
import { CreatePostPage } from '@/pages/CreatePostPage';
import { NewsPage } from '@/pages/NewsPage';
import { NewsManagerOverlay } from '@/components/ui/NewsManagerOverlay';
import { INITIAL_POSTS, Post, Comment, BREAKING_NEWS } from '@/feature/posts/data/posts.mock';

type View = 'home' | 'post' | 'create' | 'about' | 'news';

function App() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [view, setView] = useState<View>('home');
  const [activePost, setActivePost] = useState<Post | null>(null);
  const [userInteractions, setUserInteractions] = useState<Record<number, 'liked' | null>>({});
  const [categories, setCategories] = useState(['Retro', 'News', 'Review', 'Nintendo', 'Sega', 'Tech', 'Off-Topic']);
  
  // News Manager State
  const [breakingNews, setBreakingNews] = useState(BREAKING_NEWS);
  const [isTickerVisible, setIsTickerVisible] = useState(true);
  const [isNewsManagerOpen, setIsNewsManagerOpen] = useState(false);

  // Enforce dark mode
  React.useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const nav = (v: View, post: Post | null = null) => {
    setView(v);
    if (post) setActivePost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLike = (postId: number) => {
    const hasLiked = userInteractions[postId] === 'liked';
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + (hasLiked ? -1 : 1) } : p));
    setUserInteractions(prev => ({ ...prev, [postId]: hasLiked ? null : 'liked' }));
    if (activePost?.id === postId) setActivePost(prev => prev ? ({ ...prev, likes: prev.likes + (hasLiked ? -1 : 1) }) : null);
  };

  const addComment = (text: string) => {
    if (!activePost) return;
    const newComment: Comment = { user: "Visitante", text, date: "Agora" };
    setPosts(prev => prev.map(p => p.id === activePost.id ? { ...p, comments: [newComment, ...p.comments] } : p));
    setActivePost(prev => prev ? ({ ...prev, comments: [newComment, ...prev.comments] }) : null);
  };

  return (
    <div className="font-modern selection:bg-snes-purple/20">
      <div className="app-container">
        <Header 
        onNavigate={setView} 
        activeView={view}
        posts={posts}
        onPostSelect={(post) => {
          setActivePost(post);
          setView('post');
        }}
        showTicker={isTickerVisible}
        activeNews={BREAKING_NEWS}
        onOpenNewsManager={() => setIsNewsManagerOpen(true)}
      />

        {/* 
           Dynamic Spacer Calculation:
           - Header base height: ~64px (h-16) to ~80px (md:h-20)
           - Ticker height: 40px (h-10)
           - Total Home: ~104px (mobile) / ~120px (desktop)
           - Total Other: ~64px / ~80px
           - Added extra buffer for "elegance" (whitespace)
        */}
        <div className={`transition-all duration-300 ${
          view === 'home' && isTickerVisible 
            ? 'h-[110px] md:h-[130px]' 
            : 'h-[70px] md:h-[90px]'
        }`}></div>

        <main className="main-content">
          {view === 'home' && <HomePage posts={posts} onPostClick={(post) => nav('post', post)} />}

          {view === 'create' && (
            <CreatePostPage 
              categories={categories}
              onAddCategory={(newCat) => setCategories([...categories, newCat])}
              onCreate={(newPostData) => {
                const newPost: Post = {
                  ...newPostData,
                  id: Date.now(),
                  date: new Date().toLocaleDateString('pt-BR'),
                  likes: 0,
                  comments: []
                };
                setPosts([newPost, ...posts]);
                nav('home');
              }}
              onCancel={() => nav('home')}
            />
          )}

          {view === 'post' && (
            <PostPage
              post={activePost}
              onBack={() => nav('home')}
              onLike={handleLike}
              isLiked={activePost ? userInteractions[activePost.id] === 'liked' : false}
              onAddComment={addComment}
            />
          )}

          {view === 'about' && (
            <div className="container-page">
              <h1 className="text-section-title text-4xl mb-4">Sobre o Projeto</h1>
              <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
                Uma homenagem aos blogs dos anos 90 e a era de ouro dos videogames.
              </p>
            </div>
          )}

          {view === 'news' && <NewsPage />}
        </main>

        <Footer />
        
        <NewsManagerOverlay 
          isOpen={isNewsManagerOpen}
          onClose={() => setIsNewsManagerOpen(false)}
          news={breakingNews}
          onAddNews={(item) => setBreakingNews([...breakingNews, item])}
          onRemoveNews={(index) => setBreakingNews(breakingNews.filter((_, i) => i !== index))}
          isTickerVisible={isTickerVisible}
          onToggleTicker={() => setIsTickerVisible(!isTickerVisible)}
        />
      </div>
    </div>
  );
}

export default App;
