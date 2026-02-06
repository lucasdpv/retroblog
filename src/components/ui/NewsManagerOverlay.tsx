import { useState } from 'react';
import { X, Plus, Trash2, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface NewsManagerOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    news: string[];
    onAddNews: (item: string) => void;
    onRemoveNews: (index: number) => void;
    isTickerVisible: boolean;
    onToggleTicker: () => void;
}

export const NewsManagerOverlay = ({ 
    isOpen, 
    onClose, 
    news, 
    onAddNews, 
    onRemoveNews,
    isTickerVisible,
    onToggleTicker
}: NewsManagerOverlayProps) => {
    const [newItem, setNewItem] = useState('');

    if (!isOpen) return null;

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (newItem.trim()) {
            onAddNews(newItem.trim());
            setNewItem('');
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
                className="overlay-backdrop"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="modal-snes max-w-2xl">
                <button 
                    onClick={onClose}
                    className="absolute right-6 top-6 text-gray-400 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-pixel uppercase italic text-white mb-6 flex items-center gap-3">
                    <AlertCircle className="text-snes-red" />
                    Gerenciar Breaking News
                </h2>

                <div className="space-y-8">
                    {/* Toggle */}
                    <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${isTickerVisible ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                {isTickerVisible ? <Eye size={20} /> : <EyeOff size={20} />}
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest text-white">Barra de Notícias</h3>
                                <p className="text-xs text-gray-400">Exibir linha de destaques no topo</p>
                            </div>
                        </div>
                        <button 
                            onClick={onToggleTicker}
                            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                                isTickerVisible 
                                    ? 'bg-green-500 hover:bg-green-400 text-black' 
                                    : 'bg-white/10 hover:bg-white/20 text-gray-400'
                            }`}
                        >
                            {isTickerVisible ? 'Ativado' : 'Desativado'}
                        </button>
                    </div>

                    {/* Add New */}
                    <form onSubmit={handleAdd} className="flex gap-2">
                        <input 
                            type="text" 
                            value={newItem}
                            onChange={(e) => setNewItem(e.target.value)}
                            className="flex-1 input-snes-dark"
                            placeholder="Digite uma nova manchete..."
                        />
                        <button 
                            type="submit"
                            className="bg-snes-purple hover:bg-snes-purple-light text-white px-6 rounded-xl transition-colors"
                        >
                            <Plus size={24} />
                        </button>
                    </form>

                    {/* List */}
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                        {news.length === 0 ? (
                            <p className="text-center text-gray-500 py-8 italic">Nenhuma notícia cadastrada.</p>
                        ) : (
                            news.map((item, index) => (
                                <div key={index} className="list-item-snes group">
                                    <span className="text-sm font-medium text-gray-300">{item}</span>
                                    <button 
                                        onClick={() => onRemoveNews(index)}
                                        className="text-gray-500 hover:text-red-400 p-2 opacity-0 group-hover:opacity-100 transition-all"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
