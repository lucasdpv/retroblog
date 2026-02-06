import { Post } from '@/feature/posts/data/posts.mock';
import { Calendar, MessageSquare, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface PostCardProps {
    post: Post;
    onClick: (post: Post) => void;
    className?: string; // Allow external grid positioning
}

export const PostCard = ({ post, onClick, className = '' }: PostCardProps) => {
    return (
        <div className={`card-post group ${className}`} onClick={() => onClick(post)}>
            <div className="card-image-container shrink-0">
                <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="card-img"
                />
                <div className="card-badge-pos">
                  <Badge>{post.category}</Badge>
                </div>
            </div>

            <div className="card-content">
                <div className="meta-row text-[10px] md:text-[11px] font-bold uppercase tracking-widest">
                    <div className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{post.date}</span>
                    </div>
                     <div className="likes-count">
                        <Heart size={12} className={post.likes > 100 ? "fill-current text-snes-red" : ""} />
                        <span>{post.likes}</span>
                    </div>
                </div>

                <h3 className="text-post-title text-lg md:text-xl">
                    {post.title}
                </h3>
                
                <p className="text-post-excerpt grow">
                    {post.excerpt}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 dark:border-white/5">
                     <div className="flex items-center space-x-2 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                        <MessageSquare size={12} />
                        <span>{post.comments.length} Comentários</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
