import { usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ChevronRight, ExternalLink, Globe, Link2, Sparkles } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import type { SharedProps, Pengaturan } from '@/types';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface TautanItem {
    id: number;
    label: string;
    description: string | null;
    url: string;
    icon_name: string | null;
    kategori: string | null;
    buka_tab_baru: boolean;
}

interface GroupedLinks {
    category: string | null;
    items: TautanItem[];
}

interface TautanProps {
    pengaturan: Pengaturan;
    groupedLinks: GroupedLinks[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-tautan" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-tautan)" />
    </svg>
);

export default function Tautan({ pengaturan, groupedLinks }: TautanProps) {
    return (
        <PublicLayout>
            {/* Hero Header */}
            <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white overflow-hidden min-h-[44vh] flex items-center py-24 lg:py-28">
                <GeometricPattern />

                <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="max-w-3xl"
                    >
                        {/* Breadcrumbs */}
                        <motion.nav
                            variants={fadeInUp}
                            className="flex items-center gap-2 text-white/60 text-xs sm:text-sm mb-6"
                            aria-label="Breadcrumb"
                        >
                            <a href="/" className="hover:text-white transition-colors">
                                Beranda
                            </a>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium">Tautan Penting</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Link2 className="w-3.5 h-3.5" />
                            <span>Direktori Akses Eksternal & Internal</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Direktori Tautan & Layanan Digital
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Akses langsung menuju portal akademik, Learning Management System (LMS), Dapodik Kemdikbud, dan jejaring pendidikan Muhammadiyah.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Links Content */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {groupedLinks.length > 0 ? (
                        <div className="space-y-12">
                            {groupedLinks.map((group, gIdx) => (
                                <div key={gIdx} className="space-y-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full bg-primary-600 shadow-xs" />
                                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                                            {group.category || 'Layanan Utama'}
                                        </h2>
                                        <div className="flex-1 h-px bg-neutral-200" />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {group.items.map((item) => {
                                            const IconComponent = item.icon_name
                                                ? ((LucideIcons as any)[item.icon_name] || Globe)
                                                : Globe;

                                            return (
                                                <a
                                                    key={item.id}
                                                    href={item.url}
                                                    target={item.buka_tab_baru ? '_blank' : '_self'}
                                                    rel="noopener noreferrer"
                                                    className="group bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:border-primary-300 hover:-translate-y-1"
                                                >
                                                    <div>
                                                        <div className="flex items-center justify-between mb-4">
                                                            <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                                                                <IconComponent className="w-6 h-6 stroke-[1.8]" />
                                                            </div>
                                                            <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 group-hover:text-primary-600 group-hover:bg-primary-50 transition-colors">
                                                                <ExternalLink className="w-4 h-4" />
                                                            </div>
                                                        </div>

                                                        <h3 className="font-bold text-base sm:text-lg text-neutral-900 group-hover:text-primary-600 transition-colors leading-snug">
                                                            {item.label}
                                                        </h3>

                                                        {item.description && (
                                                            <p className="mt-2 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                                                                {item.description}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-primary-600">
                                                        <span>Kunjungi Website</span>
                                                        <span className="text-[11px] text-neutral-400 font-normal truncate max-w-[140px]">
                                                            {item.url.replace(/^https?:\/\//, '')}
                                                        </span>
                                                    </div>
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <Link2 className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Tautan Belum Tersedia</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Direktori tautan resmi akan segera diperbarui.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
