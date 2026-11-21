import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TextRevealScrollProps {
    text: string;
    className?: string;
    highlightWords?: string[];
}

export function TextRevealScroll({ text, className, highlightWords = [] }: TextRevealScrollProps) {
    const containerRef = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start 0.85', 'end 0.45'],
    });

    const words = text.split(' ');

    return (
        <p
            ref={containerRef}
            className={cn('flex flex-wrap gap-x-2 gap-y-1 text-2xl sm:text-3xl lg:text-4xl font-serif font-bold leading-snug', className)}
        >
            {words.map((word, index) => {
                const start = index / words.length;
                const end = start + 1 / words.length;

                return (
                    <Word
                        key={index}
                        progress={scrollYProgress}
                        range={[start, end]}
                        isHighlight={highlightWords.some((h) => word.toLowerCase().includes(h.toLowerCase()))}
                    >
                        {word}
                    </Word>
                );
            })}
        </p>
    );
}

function Word({
    children,
    progress,
    range,
    isHighlight,
}: {
    children: string;
    progress: any;
    range: [number, number];
    isHighlight?: boolean;
}) {
    const opacity = useTransform(progress, range, [0.18, 1]);
    const y = useTransform(progress, range, [4, 0]);

    return (
        <span className="relative inline-block">
            <motion.span
                style={{ opacity, y }}
                className={cn(
                    'inline-block transition-colors duration-200',
                    isHighlight
                        ? 'text-gold-500 underline decoration-gold-300/60 decoration-2 underline-offset-4'
                        : 'text-neutral-900'
                )}
            >
                {children}
            </motion.span>
        </span>
    );
}
