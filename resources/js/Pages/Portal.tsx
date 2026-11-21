import { Head, Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowLeft, Calendar, FileText, CheckCircle2, Lock, ArrowRight, ExternalLink } from 'lucide-react';
import type { SharedProps } from '@/types';
import { fadeInUp, staggerContainer } from '@/lib/motion';

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-portal" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M50 0 L100 25 L100 75 L50 100 L0 75 L0 25 Z" fill="none" stroke="currentColor" strokeWidth="1" className="text-white" />
                <path d="M50 25 L75 37.5 L75 62.5 L50 75 L25 62.5 L25 37.5 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold-500" />
                <circle cx="50" cy="50" r="5" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-portal)" />
    </svg>
);

export default function Portal() {
    const { pengaturan } = usePage<SharedProps>().props;

    const features = [
        { icon: <FileText className="w-5 h-5 text-primary-300" />, label: 'Nilai & E-Rapor Digital' },
        { icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />, label: 'Absensi Siswa Real-time' },
        { icon: <Calendar className="w-5 h-5 text-gold-400" />, label: 'Jadwal Kuliah/Ujian Terpadu' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-950 via-primary-900 to-neutral-950 relative overflow-hidden flex flex-col items-center justify-center p-4 selection:bg-gold-500 selection:text-primary-900">
            <Head title={`Portal Akademik Siswa — ${pengaturan?.site_name || 'SMK Muhammadiyah Bligo'}`} />

            <GeometricPattern />

            {/* Glowing ambient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/30 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-500/15 rounded-full blur-[128px] pointer-events-none" />

            <div className="relative z-10 w-full max-w-xl mx-auto">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="flex flex-col items-center text-center bg-white/10 backdrop-blur-xl border border-white/20 p-8 sm:p-12 rounded-3xl shadow-2xl"
                >
                    {/* Animated Icon */}
                    <motion.div
                        variants={fadeInUp}
                        className="w-20 h-20 rounded-3xl bg-gradient-to-br from-gold-400 to-amber-500 text-neutral-950 flex items-center justify-center shadow-xl shadow-gold-500/20 mb-6"
                    >
                        <Lock className="w-9 h-9 stroke-[2.2]" />
                    </motion.div>

                    {/* School Identity */}
                    <motion.span variants={fadeInUp} className="text-xs uppercase tracking-[0.25em] text-gold-300 font-bold mb-2">
                        Pusat Akses Siswa & Wali Murid
                    </motion.span>

                    <motion.h1
                        variants={fadeInUp}
                        className="font-serif text-3xl sm:text-4xl font-extrabold text-white mb-3"
                        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                    >
                        Portal Akademik Digital
                    </motion.h1>

                    <motion.p variants={fadeInUp} className="text-sm text-white/80 max-w-md mx-auto mb-8 leading-relaxed font-normal">
                        Layanan terintegrasi untuk memantau perkembangan belajar, kehadiran presensi harian, dan informasi kelulusan siswa SMK Muhammadiyah Bligo.
                    </motion.p>

                    {/* Features list */}
                    <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-8">
                        {features.map((f, idx) => (
                            <div key={idx} className="p-3 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center gap-2">
                                {f.icon}
                                <span className="text-xs font-semibold text-white/90">{f.label}</span>
                            </div>
                        ))}
                    </motion.div>

                    {/* Primary Button */}
                    <motion.div variants={fadeInUp} className="w-full space-y-3">
                        <a
                            href="https://portal.smkmuhbligo.sch.id"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-4 px-6 rounded-2xl font-bold text-sm text-neutral-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 shadow-xl shadow-gold-500/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                        >
                            <span>Buka Portal Siswa</span>
                            <ExternalLink className="w-4 h-4" />
                        </a>

                        <Link
                            href="/"
                            className="w-full py-3 px-6 rounded-2xl font-semibold text-xs text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-2 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali ke Website Utama</span>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
