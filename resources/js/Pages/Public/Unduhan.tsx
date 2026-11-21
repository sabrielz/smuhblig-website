import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, FileDown, Search, Download, Calendar, FileText, Sparkles, CheckCircle2 } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface UnduhanPublicItem {
    id: number;
    slug: string;
    kategori: 'brosur' | 'kalender' | 'formulir' | 'sk' | 'lainnya';
    tanggal_terbit: string | null;
    jumlah_unduh: number;
    judul: string;
    deskripsi: string | null;
    file: {
        file_name: string;
        extension: string;
        size: number;
        human_size: string;
    } | null;
    download_url: string;
}

interface Props {
    unduhanList: UnduhanPublicItem[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-unduhan" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-unduhan)" />
    </svg>
);

export default function UnduhanIndex({ unduhanList }: Props) {
    const { t } = useTranslation();

    const [search, setSearch] = useState('');
    const [selectedKategori, setSelectedKategori] = useState('all');

    const kategoriLabels: Record<string, string> = {
        brosur: 'Brosur & Panduan SPMB',
        kalender: 'Kalender Pendidikan',
        formulir: 'Formulir Administrasi',
        sk: 'Surat Keputusan & Maklumat',
        lainnya: 'Dokumen Lainnya',
    };

    const categories = ['brosur', 'kalender', 'formulir', 'sk', 'lainnya'] as const;

    const filteredList = useMemo(() => {
        return unduhanList.filter((item) => {
            const matchCategory = selectedKategori === 'all' || item.kategori === selectedKategori;
            const q = search.toLowerCase().trim();
            const matchSearch =
                !q ||
                item.judul.toLowerCase().includes(q) ||
                (item.deskripsi && item.deskripsi.toLowerCase().includes(q));

            return matchCategory && matchSearch;
        });
    }, [unduhanList, selectedKategori, search]);

    return (
        <PublicLayout>
            <Head>
                <title>Pusat Unduhan Berkas & Brosur — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Unduh brosur SPMB, formulir administrasi sekolah, kalender akademik, dan dokumen resmi SMK Muhammadiyah Bligo." />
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
                            <span className="text-gold-300 font-medium">Pusat Unduhan</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <FileDown className="w-3.5 h-3.5" />
                            <span>Repositori Berkas & Dokumen</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Unduh Dokumen & Materi Resmi
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Akses cepat terhadap brosur penerimaan siswa baru, kalender pendidikan tahun berjalan, format formulir persuratan, dan peraturan akademik sekolah.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Pills & Search */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 custom-scrollbar">
                            <button
                                onClick={() => setSelectedKategori('all')}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                    selectedKategori === 'all'
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                Semua Dokumen ({unduhanList.length})
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedKategori(cat)}
                                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                        selectedKategori === cat
                                            ? 'bg-primary-600 text-white shadow-xs'
                                            : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                    }`}
                                >
                                    {kategoriLabels[cat]}
                                </button>
                            ))}
                        </div>

                        <div className="w-full md:w-72 relative">
                            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Cari judul berkas..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Documents List Table/Card Section */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-5xl mx-auto px-6 sm:px-8">
                    {filteredList.length > 0 ? (
                        <div className="space-y-4">
                            {filteredList.map((item) => (
                                <div
                                    key={item.id}
                                    className="group bg-white rounded-2xl border border-neutral-200/90 p-5 sm:p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-primary-300"
                                >
                                    <div className="flex items-start gap-4 min-w-0">
                                        <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                                            <FileText className="w-6 h-6 stroke-[1.8]" />
                                        </div>

                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                <span className="text-[11px] font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-full border border-primary-200/50">
                                                    {kategoriLabels[item.kategori] || item.kategori}
                                                </span>
                                                {item.file?.human_size && (
                                                    <span className="text-xs text-neutral-400">
                                                        • {item.file.human_size} ({item.file.extension.toUpperCase()})
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="font-bold text-base sm:text-lg text-neutral-900 group-hover:text-primary-600 transition-colors leading-snug">
                                                {item.judul}
                                            </h3>

                                            {item.deskripsi && (
                                                <p className="mt-1 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                                                    {item.deskripsi}
                                                </p>
                                            )}

                                            <div className="flex items-center gap-4 text-xs text-neutral-400 mt-2">
                                                {item.tanggal_terbit && (
                                                    <div className="flex items-center gap-1">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        <span>Diterbitkan: {item.tanggal_terbit}</span>
                                                    </div>
                                                )}
                                                <span>Diunduh: <strong>{item.jumlah_unduh.toLocaleString()} kali</strong></span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="shrink-0 self-end sm:self-center">
                                        <a
                                            href={item.download_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-primary-600 hover:bg-primary-700 text-white shadow-xs transition-colors transform hover:-translate-y-0.5 active:translate-y-0"
                                        >
                                            <Download className="w-4 h-4" />
                                            <span>Unduh Berkas</span>
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <FileDown className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Berkas Tidak Ditemukan</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Coba cari dengan kata kunci lain atau pilih kategori dokumen yang berbeda.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
