import React, { useRef, useState, useCallback } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { springHover } from '@/lib/motion';

export interface SpotlightCardProps extends HTMLMotionProps<'div'> {
    spotlightColor?: string;
    spotlightSize?: number;
    spotlightOpacity?: number;
    className?: string;
    children: React.ReactNode;
}

/**
 * SpotlightCard component
 * Implements mouse-tracking dynamic spotlight glow on hover & fluid spring physics.
 */
export function SpotlightCard({
    spotlightColor = 'rgba(201, 168, 76, 0.18)', // Default subtle prestige gold
    spotlightSize = 350,
    spotlightOpacity = 0.8,
    className,
    children,
    whileHover = springHover,
    ...props
}: SpotlightCardProps) {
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

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false);
        setMousePosition(null);
    }, []);

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            whileHover={whileHover}
            className={cn(
                'relative overflow-hidden rounded-2xl bg-white border border-neutral-200/90 transition-shadow duration-300',
                className
            )}
            {...props}
        >
            {/* Dynamic Spotlight radial glow mask */}
            {isHovered && mousePosition && (
                <div
                    className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 z-1"
                    style={{
                        background: `radial-gradient(${spotlightSize}px circle at ${mousePosition.x}px ${mousePosition.y}px, ${spotlightColor}, transparent 75%)`,
                        opacity: spotlightOpacity,
                    }}
                />
            )}

            {/* Content layer above spotlight */}
            <div className="relative z-10 h-full w-full">
                {children}
            </div>
        </motion.div>
    );
}

export default SpotlightCard;
