import { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';

import { Comment } from '@/feature/posts/data/posts.mock';

interface CommentSectionProps {
    comments: Comment[];
    onAddComment: (text: string) => void;
}

export const CommentSection = ({ comments, onAddComment }: CommentSectionProps) => {
    const [commentText, setCommentText] = useState('');

    const handleSubmit = () => {
        if (!commentText.trim()) return;
        onAddComment(commentText);
        setCommentText('');
    };


    return (
        <div className="comment-card">
            <h3 className="comment-title">
                <MessageSquare className="mr-2" size={20} /> Registros de Dados
            </h3>
            <div className="comment-input-row">
                <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Nova entrada no log..."
                    className="input-comment"
                />
                <button onClick={handleSubmit} className="btn-icon">
                    <Send size={16} />
                </button>
            </div>
            <div className="space-y-6">
                {comments.map((c, i) => (
                    <div key={i} className="comment-item">
                        <p className="comment-user-info">
                            {c.user} <span className="text-gray-300 ml-2">{c.date}</span>
                        </p>
                        <p className="comment-text-body">{c.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
