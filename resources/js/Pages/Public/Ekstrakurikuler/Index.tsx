import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, Activity, Search, ArrowRight, Clock, User, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface EkskulItem {
    id: number;
    slug: string;
    nama: string;
    deskripsi: string | null;
    jadwal: string | null;
    pembina?: {
        id: number;
        nama_lengkap: string;
    } | null;
    foto_url: string | null;
}

interface Props {
    ekskulList: EkskulItem[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-ekskul" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-ekskul)" />
    </svg>
);

export default function EkstrakurikulerIndex({ ekskulList }: Props) {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredList = useMemo(() => {
        return ekskulList.filter((item) => {
            const q = searchQuery.toLowerCase().trim();
            if (!q) return true;
            return (
                item.nama.toLowerCase().includes(q) ||
                (item.pembina?.nama_lengkap && item.pembina.nama_lengkap.toLowerCase().includes(q))
            );
        });
    }, [ekskulList, searchQuery]);

    return (
        <PublicLayout>
            <Head>
                <title>Ekstrakurikuler & Pengembangan Bakat — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Kembangkan bakat, kepemimpinan, olahraga, dan seni melalui kegiatan ekstrakurikuler di SMK Muhammadiyah Bligo." />
            </Head>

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
                            <Link href="/" className="hover:text-white transition-colors">
                                {t('nav.home') || 'Beranda'}
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium">Ekstrakurikuler</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Activity className="w-3.5 h-3.5" />
                            <span>Wadah Minat, Bakat & Karakter</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Eksplorasi Potensi Diri Tanpa Batas
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Dari kepanduan Hizbul Wathan, Tapak Suci Putera Muhammadiyah, tim olahraga berprestasi, hingga sains terapan dan seni modern.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Search Floating Bar */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
                    <p className="text-xs sm:text-sm text-neutral-500 font-medium hidden sm:block">
                        Menampilkan <strong className="text-neutral-900">{filteredList.length}</strong> kegiatan ekstrakurikuler
                    </p>

                    <div className="w-full sm:w-80 relative">
                        <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Cari nama ekstrakurikuler atau pembina..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                        />
                    </div>
                </div>
            </section>

            {/* Ekskul Grid Section */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {filteredList.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredList.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1.5"
                                >
                                    <Link href={`/ekstrakurikuler/${item.slug}`} className="block relative aspect-16/10 bg-neutral-100 overflow-hidden">
                                        {item.foto_url ? (
                                            <img
                                                src={item.foto_url}
                                                alt={item.nama}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-900 to-primary-700 text-white p-4 text-center">
                                                <Activity className="w-12 h-12 text-gold-400 mb-2 stroke-[1.5]" />
                                                <span className="text-xs font-semibold opacity-80">{item.nama}</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                        {item.jadwal && (
                                            <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-white/90 text-neutral-800 backdrop-blur-md flex items-center gap-1 shadow-xs">
                                                <Clock className="w-3 h-3 text-primary-600" />
                                                {item.jadwal}
                                            </span>
                                        )}
                                    </Link>

                                    <div className="p-6 flex flex-col flex-1 justify-between">
                                        <div>
                                            <h3 className="font-bold text-lg text-neutral-900 line-clamp-2 leading-snug group-hover:text-primary-600 transition-colors">
                                                <Link href={`/ekstrakurikuler/${item.slug}`}>
                                                    {item.nama}
                                                </Link>
                                            </h3>

                                            {item.deskripsi && (
                                                <p className="mt-2 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                                                    {item.deskripsi}
                                                </p>
                                            )}

                                            {item.pembina && (
                                                <p className="mt-3 text-xs text-neutral-400 flex items-center gap-1.5">
                                                    <User className="w-3.5 h-3.5 text-neutral-400" />
                                                    <span>Pembina: <strong className="text-neutral-700 font-medium">{item.pembina.nama_lengkap}</strong></span>
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-primary-600 group-hover:text-primary-700">
                                            <span>Rincian & Prestasi Ekskul</span>
                                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <Activity className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Ekstrakurikuler Tidak Ditemukan</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Coba cari dengan kata kunci lain.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
