import { ArrowRight, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

import { Post } from '@/feature/posts/data/posts.mock';

interface PostDetailProps {
    post: Post | null;
    onBack: () => void;
    onLike: (postId: number) => void;
    isLiked: boolean;
}

export const PostDetail = ({ post, onBack, onLike, isLiked }: PostDetailProps) => {
    if (!post) return null;

    return (

        <div className="post-detail-container">
            <div className="post-detail-inner">
                <button onClick={onBack} className="btn-back">
                    <ArrowRight className="rotate-180 mr-2" size={14} /> Voltar ao Feed
                </button>
                <Badge>{post.category}</Badge>
                <h1 className="text-page-title">{post.title}</h1>
                <div className="detail-image-card">
                    <img src={post.imageUrl} className="w-full" alt={post.title} />
                </div>
                <div className="detail-content-card">
                    <div className="text-content prose dark:prose-invert max-w-none">
                        {/* Legacy Support */}
                        {!post.contentBlocks && post.content.split('\n').map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                        ))}

                        {/* Block Content */}
                        {post.contentBlocks && post.contentBlocks.map((block, idx) => (
                            <div key={idx} className="mb-6">
                                {block.type === 'text' && (
                                     <p className="text-lg leading-relaxed text-gray-300 whitespace-pre-line">{block.value}</p>
                                )}
                                
                                {block.type === 'image' && (
                                    <figure className="my-8">
                                        <div className="rounded-2xl overflow-hidden border-2 border-white/5 shadow-2xl">
                                             <img src={block.url} alt="Post content" className="w-full object-cover" />
                                        </div>
                                        {block.caption && <figcaption className="text-center text-sm text-gray-500 mt-2 italic">{block.caption}</figcaption>}
                                    </figure>
                                )}

                                {block.type === 'video' && (
                                    <div className="my-8 rounded-2xl overflow-hidden border-2 border-white/5 shadow-2xl aspect-video">
                                        <iframe 
                                            width="100%" 
                                            height="100%" 
                                            src={block.url.replace("watch?v=", "embed/")} 
                                            title="YouTube video player" 
                                            frameBorder="0" 
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="detail-footer">
                        <button
                            onClick={() => onLike(post.id)}
                            className={`btn-secondary ${isLiked ? 'active' : ''}`}
                        >
                            <Heart size={16} className={isLiked ? 'fill-red-500' : ''} />
                            <span>{post.likes} Likes</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
