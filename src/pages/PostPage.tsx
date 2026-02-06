import { PostDetail } from '@/feature/posts/components/PostDetail';
import { CommentSection } from '@/feature/posts/components/CommentSection';

import { Post } from '@/feature/posts/data/posts.mock';

interface PostPageProps {
    post: Post | null;
    onBack: () => void;
    onLike: (postId: number) => void;
    isLiked: boolean;
    onAddComment: (text: string) => void;
}

export const PostPage = ({ post, onBack, onLike, isLiked, onAddComment }: PostPageProps) => {
    if (!post) return null;

    return (
        <>
            <PostDetail post={post} onBack={onBack} onLike={onLike} isLiked={isLiked} />
            <div className="container mx-auto px-4 md:px-6 pb-16 max-w-3xl">
                <CommentSection comments={post.comments} onAddComment={onAddComment} />
            </div>
        </>
    );
};
