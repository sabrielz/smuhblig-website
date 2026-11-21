import React, { useRef, useState, useCallback } from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { springHover, springTap } from '@/lib/motion';
import { Calendar, User } from 'lucide-react';

interface ArticleCardProps {
    article: {
        id: number;
        title: string;
        excerpt: string;
        thumbnail: string;
        category: {
            name: string;
            color: string;
        };
        author: {
            name: string;
            avatar: string;
        };
        published_at: string;
        slug: string;
    };
    className?: string;
}

export function ArticleCard({ article, className }: ArticleCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    }, []);

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setMousePosition(null);
            }}
            whileHover={springHover}
            whileTap={springTap}
            className={cn(
                "group relative bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-shadow duration-300 flex flex-col h-full",
                className
            )}
        >
            {/* Dynamic Spotlight Radial Tracking */}
            {isHovered && mousePosition && (
                <div
                    className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 z-1"
                    style={{
                        background: `radial-gradient(320px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 63, 135, 0.08), transparent 75%)`,
                    }}
                />
            )}

            <Link href={`/berita/${article.slug}`} className="block h-full flex flex-col relative z-10">
                {/* Thumbnail Container */}
                <div className="aspect-16/10 w-full overflow-hidden bg-neutral-100 relative">
                    <img
                        src={article.thumbnail}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* Category Badge overlay on top */}
                    <div className="absolute top-3.5 left-3.5">
                        <span
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-xs backdrop-blur-md"
                            style={{
                                backgroundColor: article.category.color ? `${article.category.color}E6` : '#003f87E6',
                                color: '#ffffff',
                            }}
                        >
                            {article.category.name}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                        {/* Title */}
                        <h3 className="font-bold text-lg sm:text-xl text-neutral-900 line-clamp-2 leading-snug group-hover:text-primary-600 transition-colors">
                            {article.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="mt-2.5 text-xs sm:text-sm text-neutral-500 line-clamp-3 leading-relaxed">
                            {article.excerpt}
                        </p>
                    </div>

                    {/* Meta info row */}
                    <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-400">
                        <div className="flex items-center gap-2 min-w-0">
                            <img
                                src={article.author.avatar}
                                alt={article.author.name}
                                className="w-6 h-6 rounded-full object-cover bg-neutral-200 shrink-0"
                            />
                            <span className="font-medium text-neutral-600 truncate max-w-[120px]">
                                {article.author.name}
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 text-neutral-500 font-medium">
                            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                            <span>{article.published_at}</span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

export default ArticleCard;
