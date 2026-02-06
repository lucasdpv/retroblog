import { useState } from 'react';
import { Post, ContentBlock } from '@/feature/posts/data/posts.mock';
import { ArrowRight, Image as ImageIcon, Type, Tag, Youtube, Plus, Trash2, User, X } from 'lucide-react';

interface CreatePostPageProps {
    onCreate: (post: Omit<Post, 'id' | 'date' | 'likes' | 'comments'>) => void;
    onCancel: () => void;
    categories: string[];
    onAddCategory: (category: string) => void;
}

export const CreatePostPage = ({ onCreate, onCancel, categories, onAddCategory }: CreatePostPageProps) => {
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        imageUrl: '',
        category: categories[0] || 'Retro',
        author: 'User'
    });

    const [blocks, setBlocks] = useState<ContentBlock[]>([
        { type: 'text', value: '' }
    ]);

    const [newCategory, setNewCategory] = useState('');
    const [isAddingCategory, setIsAddingCategory] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title || blocks.length === 0) return;

        // Generate legacy string content for backward compatibility
        const legacyContent = blocks.map(b => b.type === 'text' ? b.value : '').join('\n');

        onCreate({
            ...formData,
            content: legacyContent,
            contentBlocks: blocks
        });
    };

    const addBlock = (type: 'text' | 'image' | 'video') => {
        setBlocks([...blocks, { type, value: '', url: '' } as any]);
    };

    const updateBlock = (index: number, field: string, value: string) => {
        const newBlocks = [...blocks];
        (newBlocks[index] as any)[field] = value;
        setBlocks(newBlocks);
    };

    const removeBlock = (index: number) => {
        setBlocks(blocks.filter((_, i) => i !== index));
    };

    const handleAddCategory = () => {
        if (newCategory.trim()) {
            onAddCategory(newCategory.trim());
            setFormData({ ...formData, category: newCategory.trim() });
            setNewCategory('');
            setIsAddingCategory(false);
        }
    };

    return (
        <div className="container-page max-w-4xl mx-auto pt-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-4">
                <h1 className="text-4xl font-pixel uppercase italic text-black dark:text-white">
                    Nova Postagem
                </h1>
                <button onClick={onCancel} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-red-500 transition-colors">
                    Cancelar
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white/5 p-8 rounded-[2.5rem] border border-white/10 shadow-2xl backdrop-blur-sm">
                
                {/* Header Image */}
                <div className="relative group rounded-3xl overflow-hidden bg-black/20 h-64 border-2 border-dashed border-gray-600 flex items-center justify-center transition-all hover:border-snes-purple">
                    {formData.imageUrl ? (
                        <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-center text-gray-500">
                            <ImageIcon className="mx-auto mb-2 opacity-50" size={48} />
                            <span className="text-xs uppercase font-bold tracking-widest">Capa do Post</span>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Title */}
                    <div className="space-y-2">
                        <label className="label-snes">
                            <Type size={14} className="mr-2" /> Título
                        </label>
                        <input 
                            type="text" 
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            className="input-snes"
                            placeholder="Ex: O Legado do Super Nintendo..."
                        />
                    </div>

                    {/* Author */}
                    <div className="space-y-2">
                        <label className="label-snes">
                            <User size={14} className="mr-2" /> Autor
                        </label>
                        <input 
                            type="text" 
                            required
                            value={formData.author}
                            onChange={(e) => setFormData({...formData, author: e.target.value})}
                            className="input-snes"
                            placeholder="Seu nome ou apelido..."
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Image URL (Left) */}
                    <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center">
                            <ImageIcon size={14} className="mr-2" /> URL da Imagem de Capa
                        </label>
                        <input 
                            type="url" 
                            required
                            value={formData.imageUrl}
                            onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                            className="input-snes text-xs"
                            placeholder="https://..."
                        />
                    </div>

                    {/* Category (Right) */}
                    <div className="space-y-2">
                        <label className="label-snes">
                            <Tag size={14} className="mr-2" /> Categoria
                        </label>
                        
                        {!isAddingCategory ? (
                            <div className="flex gap-2">
                                <select 
                                    value={formData.category}
                                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                                    className="flex-1 input-snes cursor-pointer appearance-none"
                                >
                                    {categories.map(c => <option key={c} value={c} className="bg-snes-dark-bg">{c}</option>)}
                                </select>
                                <button 
                                    type="button"
                                    onClick={() => setIsAddingCategory(true)}
                                    className="bg-snes-purple/20 hover:bg-snes-purple text-white p-3 rounded-xl transition-colors"
                                    title="Nova Categoria"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <input 
                                    type="text"
                                    value={newCategory}
                                    onChange={(e) => setNewCategory(e.target.value)}
                                    className="flex-1 input-snes border-snes-purple"
                                    placeholder="Nova categoria..."
                                    autoFocus
                                />
                                <button 
                                    type="button"
                                    onClick={handleAddCategory}
                                    className="bg-snes-green text-black font-bold px-4 rounded-xl hover:scale-105 transition-transform"
                                >
                                    OK
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => {
                                        setIsAddingCategory(false);
                                        setNewCategory('');
                                    }}
                                    className="bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white px-3 rounded-xl transition-colors"
                                    title="Cancelar"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Excerpt */}
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Resumo (opcional)</label>
                    <input 
                        type="text" 
                        value={formData.excerpt}
                        onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                        className="input-snes"
                        placeholder="Uma breve descrição para o card..."
                    />
                </div>

                {/* Block Editor */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                         <label className="label-snes">
                            Conteúdo do Post
                        </label>
                        <div className="flex gap-2">
                            <button type="button" onClick={() => addBlock('text')} className="btn-block-action"><Type size={14}/> Texto</button>
                            <button type="button" onClick={() => addBlock('image')} className="btn-block-action"><ImageIcon size={14}/> Imagem</button>
                            <button type="button" onClick={() => addBlock('video')} className="btn-block-action"><Youtube size={14}/> Vídeo</button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {blocks.map((block, index) => (
                            <div key={index} className="block-card group">
                                
                                <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 flex gap-2">
                                     <button type="button" onClick={() => removeBlock(index)} className="p-2 text-red-400 hover:text-red-300 hover:bg-white/5 rounded-lg transition-colors">
                                        <Trash2 size={16} />
                                     </button>
                                </div>

                                {block.type === 'text' && (
                                    <textarea 
                                        value={block.value}
                                        onChange={(e) => updateBlock(index, 'value', e.target.value)}
                                        className="w-full bg-transparent text-white placeholder:text-gray-600 outline-none resize-none leading-relaxed h-32"
                                        placeholder="Escreva seu parágrafo..."
                                    />
                                )}

                                {block.type === 'image' && (
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-snes-blue mb-2">
                                            <ImageIcon size={16} />
                                            <span className="text-xs font-bold uppercase">Bloco de Imagem</span>
                                        </div>
                                        <input 
                                            type="url" 
                                            value={(block as any).url}
                                            onChange={(e) => updateBlock(index, 'url', e.target.value)}
                                            className="w-full bg-black/40 rounded-lg px-3 py-2 text-xs text-white outline-none border border-white/10 focus:border-snes-blue"
                                            placeholder="URL da imagem (https://...)"
                                        />
                                        {(block as any).url && (
                                            <div className="relative h-48 rounded-xl overflow-hidden bg-black/50">
                                                <img src={(block as any).url} className="w-full h-full object-contain" />
                                            </div>
                                        )}
                                    </div>
                                )}

                                {block.type === 'video' && (
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-red-500 mb-2">
                                            <Youtube size={16} />
                                            <span className="text-xs font-bold uppercase">Vídeo do YouTube</span>
                                        </div>
                                        <input 
                                            type="url" 
                                            value={(block as any).url}
                                            onChange={(e) => updateBlock(index, 'url', e.target.value)}
                                            className="w-full bg-black/40 rounded-lg px-3 py-2 text-xs text-white outline-none border border-white/10 focus:border-red-500"
                                            placeholder="URL do vídeo (YouTube)"
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <button type="button" onClick={() => addBlock('text')} className="w-full py-4 border-2 border-dashed border-white/10 hover:border-white/20 rounded-2xl text-gray-500 hover:text-white transition-all flex items-center justify-center gap-2 text-sm font-bold uppercase">
                        <Plus size={16} /> Adicionar novo bloco de texto
                    </button>
                </div>

                {/* Action */}
                <div className="flex justify-end pt-4 border-t border-white/5">
                    <button type="submit" className="btn-primary flex items-center px-8 py-4 text-lg shadow-xl hover:scale-105 transition-transform">
                        Publicar Agora <ArrowRight className="ml-2" />
                    </button>
                </div>

            </form>
        </div>
    );
};
