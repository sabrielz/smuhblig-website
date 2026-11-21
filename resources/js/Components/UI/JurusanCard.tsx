import React, { useRef, useState, useCallback } from 'react';
import { Link } from '@inertiajs/react';
import { motion, useSpring } from 'framer-motion';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import { springHover, springTap } from '@/lib/motion';

interface JurusanCardProps {
    jurusan: {
        kode: string;
        slug: string;
        nama: string;
        tagline: string;
        color_start: string;
        color_end: string;
        icon_name: string;
    };
    className?: string;
}

export function JurusanCard({ jurusan, className }: JurusanCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);
    const [isHovered, setIsHovered] = useState(false);

    // 3D Tilt Spring Physics
    const springConfig = { damping: 20, stiffness: 300 };
    const rotateX = useSpring(0, springConfig);
    const rotateY = useSpring(0, springConfig);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setMousePosition({ x, y });

        // Calculate 3D tilt
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const maxTilt = 7;
        const rX = ((y - centerY) / centerY) * -maxTilt;
        const rY = ((x - centerX) / centerX) * maxTilt;

        rotateX.set(rX);
        rotateY.set(rY);
    }, [rotateX, rotateY]);

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false);
        setMousePosition(null);
        rotateX.set(0);
        rotateY.set(0);
    }, [rotateX, rotateY]);

    const IconComponent = (Icons[jurusan.icon_name as keyof typeof Icons] || Icons.GraduationCap) as React.ElementType;

    return (
        <div style={{ perspective: 1000 }} className="h-full">
            <motion.div
                ref={cardRef}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleMouseLeave}
                whileTap={springTap}
                className={cn(
                    "relative group overflow-hidden rounded-3xl shadow-sm hover:shadow-2xl transition-shadow duration-500 border border-white/15 h-full will-change-transform",
                    className
                )}
                style={{
                    backgroundImage:
                        jurusan.color_start && jurusan.color_end
                            ? `linear-gradient(135deg, ${jurusan.color_start} 0%, ${jurusan.color_end} 100%)`
                            : 'linear-gradient(135deg, #001f4d 0%, #003f87 100%)',
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
            >
                {/* Dynamic Spotlight Radial Tracking */}
                {isHovered && mousePosition && (
                    <div
                        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 z-1"
                        style={{
                            background: `radial-gradient(350px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 255, 255, 0.28), transparent 75%)`,
                        }}
                    />
                )}

                {/* Subtle Texture Glow */}
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-500 pointer-events-none" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />

                <Link href={`/jurusan/${jurusan.slug}`} className="block p-7 sm:p-8 h-full flex flex-col justify-between relative z-10">
                    {/* Top Row: Icon & Tag */}
                    <div className="flex items-start justify-between relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-md border border-white/25 group-hover:scale-110 group-hover:bg-white/25 transition-all duration-300 shadow-sm">
                            <IconComponent className="w-7 h-7 text-white" strokeWidth={1.75} />
                        </div>

                        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white font-mono text-xs font-bold uppercase tracking-wider border border-white/25 shadow-2xs">
                            {jurusan.kode}
                        </span>
                    </div>

                    {/* Content & Descriptions */}
                    <div className="relative z-10 pt-6">
                        <h3 className="text-white font-bold text-xl sm:text-2xl tracking-tight mb-2 leading-snug group-hover:text-gold-200 transition-colors">
                            {jurusan.nama}
                        </h3>
                        <p className="text-white/85 text-xs sm:text-sm leading-relaxed line-clamp-2">
                            {jurusan.tagline}
                        </p>

                        {/* Bottom Action Bar */}
                        <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-white/90 group-hover:text-white">
                            <span>Pelajari Kompetensi</span>
                            <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-neutral-950 transition-all duration-300 transform group-hover:translate-x-1.5 shadow-sm">
                                <Icons.ArrowRight className="w-4 h-4" strokeWidth={2} />
                            </div>
                        </div>
                    </div>
                </Link>
            </motion.div>
        </div>
    );
}

export default JurusanCard;
