import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import * as icons from 'lucide-react';
import { staggerContainer, scaleIn } from '@/lib/motion';

function AnimatedCounter({
    value,
    suffix = '',
    grouping = true,
}: {
    value: number;
    suffix?: string;
    grouping?: boolean;
}) {
    const target = Number.isFinite(Number(value)) ? Number(value) : 0;
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    useEffect(() => {
        if (!inView) return;
        if (target <= 0) {
            setCount(0);
            return;
        }

        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            current = Math.min(Math.round(increment * step), target);
            setCount(current);
            if (current >= target) clearInterval(timer);
        }, duration / steps);

        return () => clearInterval(timer);
    }, [inView, target]);

    return (
        <span ref={ref} className="tabular-nums">
            {grouping ? count.toLocaleString('id-ID') : count}
            {suffix}
        </span>
    );
}

const GeometricPattern = () => (
    <svg
        className="hidden md:block absolute inset-0 w-full h-full opacity-[0.035] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern
                id="geo-pattern-beranda-stat"
                x="0"
                y="0"
                width="80"
                height="80"
                patternUnits="userSpaceOnUse"
            >
                <polygon
                    points="40,4 76,22 76,58 40,76 4,58 4,22"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                />
                <polygon
                    points="40,16 64,28 64,52 40,64 16,52 16,28"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.5"
                />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-beranda-stat)" />
    </svg>
);

export interface StatItemData {
    key: string;
    label: string;
    value: number;
    suffix?: string;
    icon_name?: string;
    order?: number;
    is_active?: boolean;
}

export interface StatistikSectionProps {
    statistik?: StatItemData[];
}

export function StatistikSection({ statistik }: StatistikSectionProps) {
    if (!statistik || statistik.length === 0) return null;

    return (
        <section
            id="beranda-statistik"
            className="relative py-14 lg:py-18 bg-primary-900 border-y border-primary-800/80 overflow-hidden"
            aria-label="Statistik sekolah"
        >
            <GeometricPattern />

            {/* Subtle Gradient Glow accents */}
            <div className="absolute top-1/2 left-10 -translate-y-1/2 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 right-10 -translate-y-1/2 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
                >
                    {statistik.map((item, idx) => {
                        const iconKey = item.icon_name
                            ? item.icon_name
                                  .split(/[-_\s]+/)
                                  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                                  .join('')
                            : '';
                        const IconComponent =
                            (iconKey && (icons as Record<string, unknown>)[iconKey]
                                ? (icons as Record<string, unknown>)[iconKey]
                                : icons.Activity) as icons.LucideIcon;

                        return (
                            <motion.div
                                key={item.key || idx}
                                variants={scaleIn}
                                className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xs flex flex-col items-center text-center shadow-xs"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gold-500/15 text-gold-400 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-neutral-950 flex items-center justify-center transition-all duration-300 mb-4 shadow-2xs">
                                    <IconComponent className="w-6 h-6 stroke-[1.8]" />
                                </div>

                                <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-2">
                                    <AnimatedCounter
                                        value={item.value}
                                        suffix={item.suffix ?? ''}
                                        grouping={!item.key?.startsWith('tahun')}
                                    />
                                </div>

                                <p className="text-xs sm:text-sm font-medium text-white/75 group-hover:text-white transition-colors leading-snug max-w-[200px]">
                                    {item.label}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
