import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { PostCard } from './PostCard';

import { Post } from '@/feature/posts/data/posts.mock';

interface PostListProps {
    posts: Post[];
    onPostClick: (post: Post) => void;
}

export const PostList = ({ posts, onPostClick }: PostListProps) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPosts = useMemo(() =>
        posts.filter(p =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase())
        ),
        [posts, searchTerm]
    );


    return (
        <div className="container mx-auto px-4 md:px-6 py-10">
            <div className="post-list-header">
                <div>
                    <h3 className="text-section-title">Cápsula do Tempo</h3>
                </div>
                <div className="search-wrapper">
                    <input
                        type="text"
                        placeholder="Pesquisar..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-search"
                    />
                    <Search className="search-icon" size={16} />
                </div>
            </div>

            <div className="post-grid">
                {filteredPosts.map(p => (
                    <PostCard key={p.id} post={p} onClick={() => onPostClick(p)} />
                ))}
            </div>
        </div>
    );
};
