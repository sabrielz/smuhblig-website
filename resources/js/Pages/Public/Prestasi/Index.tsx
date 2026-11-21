import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, Trophy, Search, ArrowRight, Calendar, Award, Sparkles, Filter } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Badge } from '@/Components/UI/Badge';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface PrestasiItem {
    id: number;
    slug: string;
    tingkat: 'sekolah' | 'kabupaten' | 'provinsi' | 'nasional' | 'internasional';
    tingkat_label: string;
    kategori: 'akademik' | 'non_akademik';
    kategori_label: string;
    tahun: number;
    tanggal: string | null;
    jurusan?: {
        id: number;
        nama: string;
        slug: string;
    } | null;
    judul: string;
    ringkasan: string | null;
    foto_url: string | null;
}

interface Props {
    prestasiList: PrestasiItem[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-prestasi" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-prestasi)" />
    </svg>
);

export default function PrestasiIndex({ prestasiList }: Props) {
    const { t } = useTranslation();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTingkat, setSelectedTingkat] = useState('');
    const [selectedKategori, setSelectedKategori] = useState('');
    const [selectedTahun, setSelectedTahun] = useState('');

    const years = useMemo(() => {
        const uniqueYears = Array.from(new Set(prestasiList.map((p) => p.tahun)));
        return uniqueYears.sort((a, b) => b - a);
    }, [prestasiList]);

    const filteredList = useMemo(() => {
        return prestasiList.filter((item) => {
            const matchesTingkat = !selectedTingkat || item.tingkat === selectedTingkat;
            const matchesKategori = !selectedKategori || item.kategori === selectedKategori;
            const matchesTahun = !selectedTahun || item.tahun.toString() === selectedTahun;

            const q = searchQuery.toLowerCase().trim();
            const matchesSearch =
                !q ||
                item.judul.toLowerCase().includes(q) ||
                (item.ringkasan && item.ringkasan.toLowerCase().includes(q));

            return matchesTingkat && matchesKategori && matchesTahun && matchesSearch;
        });
    }, [prestasiList, selectedTingkat, selectedKategori, selectedTahun, searchQuery]);

    return (
        <PublicLayout>
            <Head>
                <title>Koleksi Prestasi & Kejuaraan — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Kompilasi penghargaan dan kejuaraan membanggakan yang diraih peserta didik SMK Muhammadiyah Bligo." />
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
                            <span className="text-gold-300 font-medium">Prestasi Siswa</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Trophy className="w-3.5 h-3.5 text-gold-400" />
                            <span>Galeri Prestasi & Kejuaraan</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Jejak Kemenangan Siswa
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Bukti nyata kerja keras, dedikasi pembina, dan potensi luar biasa siswa SMK Muhammadiyah Bligo di beragam kompetisi bergengsi.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter & Search Bar Floating */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {/* Search input */}
                        <div className="relative">
                            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Cari nama lomba atau juara..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                            />
                        </div>

                        {/* Tingkat Select */}
                        <div>
                            <select
                                value={selectedTingkat}
                                onChange={(e) => setSelectedTingkat(e.target.value)}
                                className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white"
                            >
                                <option value="">Semua Tingkat</option>
                                <option value="internasional">Internasional</option>
                                <option value="nasional">Nasional</option>
                                <option value="provinsi">Provinsi</option>
                                <option value="kabupaten">Kabupaten / Karesidenan</option>
                                <option value="sekolah">Tingkat Sekolah</option>
                            </select>
                        </div>

                        {/* Kategori Select */}
                        <div>
                            <select
                                value={selectedKategori}
                                onChange={(e) => setSelectedKategori(e.target.value)}
                                className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white"
                            >
                                <option value="">Semua Kategori</option>
                                <option value="akademik">Akademik / LKS Vokasi</option>
                                <option value="non_akademik">Non-Akademik / Olahraga / Seni</option>
                            </select>
                        </div>

                        {/* Tahun Select */}
                        <div>
                            <select
                                value={selectedTahun}
                                onChange={(e) => setSelectedTahun(e.target.value)}
                                className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white"
                            >
                                <option value="">Semua Tahun</option>
                                {years.map((y) => (
                                    <option key={y} value={y.toString()}>
                                        Tahun {y}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Prestasi Grid List */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {filteredList.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredList.map((p) => (
                                <div
                                    key={p.id}
                                    className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1.5"
                                >
                                    <Link href={`/prestasi/${p.slug}`} className="block relative aspect-16/10 bg-neutral-100 overflow-hidden">
                                        {p.foto_url ? (
                                            <img
                                                src={p.foto_url}
                                                alt={p.judul}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-900 to-primary-700 text-white p-4 text-center">
                                                <Trophy className="w-12 h-12 text-gold-400 mb-2 stroke-[1.5]" />
                                                <span className="text-xs font-semibold opacity-80">Dokumentasi Penghargaan</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-primary-900 backdrop-blur-md shadow-xs flex items-center gap-1.5">
                                            <Award className="w-3.5 h-3.5 text-gold-500" />
                                            {p.tingkat_label}
                                        </span>

                                        <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-black/60 text-white backdrop-blur-md flex items-center gap-1">
                                            <Calendar className="w-3 h-3 text-gold-400" />
                                            {p.tahun}
                                        </span>
                                    </Link>

                                    <div className="p-6 flex flex-col flex-1">
                                        <h3 className="font-bold text-base sm:text-lg text-neutral-900 line-clamp-2 leading-snug group-hover:text-primary-600 transition-colors">
                                            <Link href={`/prestasi/${p.slug}`}>
                                                {p.judul}
                                            </Link>
                                        </h3>

                                        {p.ringkasan && (
                                            <p className="mt-2 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed flex-1">
                                                {p.ringkasan}
                                            </p>
                                        )}

                                        <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-primary-600 group-hover:text-primary-700">
                                            <span>Baca Liputan Kejuaraan</span>
                                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <Trophy className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Prestasi Tidak Ditemukan</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Tidak ada data prestasi yang cocok dengan kombinasi filter atau kata kunci Anda.
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedTingkat('');
                                    setSelectedKategori('');
                                    setSelectedTahun('');
                                }}
                                className="mt-5 px-5 py-2.5 rounded-xl bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 transition-colors shadow-xs"
                            >
                                Reset Filter
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
