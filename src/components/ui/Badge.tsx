interface BadgeProps {
    children: string;
    variant?: 'default' | 'hero';
}

export const Badge = ({ children, variant = "default" }: BadgeProps) => {
    // Map categories to colors
    const getColorClass = (category: string) => {
        const cat = category.toLowerCase();
        if (['review', 'análise'].includes(cat)) return 'red';
        if (['listas', 'top 10', 'dicas'].includes(cat)) return 'yellow';
        if (['hardware', 'tech', 'news', 'notícias'].includes(cat)) return 'blue';
        if (['história', 'retro', 'indie'].includes(cat)) return 'green';
        if (['cultura', 'música', 'evento'].includes(cat)) return 'purple';
        return '';
    };

    const colorClass = getColorClass(children);
    const baseClass = variant === "hero" ? "badge-hero" : "badge-category";

    return (
        <span className={`${baseClass} ${colorClass}`}>
            {children}
        </span>
    );
};
