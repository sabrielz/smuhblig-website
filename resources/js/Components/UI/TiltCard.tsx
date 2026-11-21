import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    maxTilt?: number;
    className?: string;
    glareEffect?: boolean;
}

export function TiltCard({
    children,
    maxTilt = 8,
    className,
    glareEffect = true,
    ...props
}: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

    const springConfig = { damping: 20, stiffness: 250 };
    const rotateX = useSpring(0, springConfig);
    const rotateY = useSpring(0, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Invert for natural tilt
        const rX = ((y - centerY) / centerY) * -maxTilt;
        const rY = ((x - centerX) / centerX) * maxTilt;

        rotateX.set(rX);
        rotateY.set(rY);

        if (glareEffect) {
            setGlarePos({
                x: (x / rect.width) * 100,
                y: (y / rect.height) * 100,
                opacity: 0.25,
            });
        }
    };

    const handleMouseLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
        if (glareEffect) {
            setGlarePos((prev) => ({ ...prev, opacity: 0 }));
        }
    };

    return (
        <div style={{ perspective: 1000 }} className="inline-block w-full">
            <motion.div
                ref={cardRef}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={cn('relative will-change-transform transition-shadow duration-300', className)}
                {...(props as any)}
            >
                {children}

                {glareEffect && (
                    <div
                        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
                        style={{
                            opacity: glarePos.opacity,
                            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.4) 0%, transparent 70%)`,
                            mixBlendMode: 'overlay',
                        }}
                    />
                )}
            </motion.div>
        </div>
    );
}
