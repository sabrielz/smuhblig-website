import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, GraduationCap, Briefcase, BookOpen, Search, Users, Award, Mail } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface GuruItem {
    id: number;
    nama: string;
    nama_lengkap: string;
    kelompok: 'guru' | 'tendik';
    jurusan_id: number | null;
    jurusan?: {
        id: number;
        nama: string;
        slug: string;
    } | null;
    jabatan: string;
    mapel: string | null;
    foto_url: string | null;
}

interface JurusanFilter {
    id: number;
    nama: string;
    slug: string;
}

interface Props {
    guruList: GuruItem[];
    jurusans: JurusanFilter[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-guru" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-guru)" />
    </svg>
);

export default function GuruPublik({ guruList, jurusans }: Props) {
    const { t } = useTranslation();

    const [activeTab, setActiveTab] = useState<'semua' | 'guru' | 'tendik'>('semua');
    const [selectedJurusan, setSelectedJurusan] = useState<string>('semua');
    const [searchQuery, setSearchQuery] = useState<string>('');

    const filteredList = useMemo(() => {
        return guruList.filter((item) => {
            if (activeTab !== 'semua' && item.kelompok !== activeTab) {
                return false;
            }

            if (selectedJurusan !== 'semua') {
                if (String(item.jurusan_id) !== selectedJurusan) {
                    return false;
                }
            }

            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                const matchNama = item.nama_lengkap.toLowerCase().includes(q);
                const matchJabatan = item.jabatan.toLowerCase().includes(q);
                const matchMapel = item.mapel ? item.mapel.toLowerCase().includes(q) : false;
                return matchNama || matchJabatan || matchMapel;
            }

            return true;
        });
    }, [guruList, activeTab, selectedJurusan, searchQuery]);

    return (
        <PublicLayout>
            <Head>
                <title>Pendidik & Tenaga Kependidikan — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Profil dewan guru profesional dan staf tenaga kependidikan berdedikasi SMK Muhammadiyah Bligo." />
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
                            <span className="text-gold-300 font-medium">Guru & Tendik</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Users className="w-3.5 h-3.5" />
                            <span>Pendidik & Tenaga Kependidikan</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Sosok Inspiratif di Balik Prestasi Siswa
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Tenaga pendidik bersertifikasi profesional dengan latar belakang keilmuan yang kompeten serta staf administrasi yang berdedikasi tinggi.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Tabs & Search Bar */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                        {/* Tabs kelompok */}
                        <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 custom-scrollbar">
                            <button
                                onClick={() => setActiveTab('semua')}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                    activeTab === 'semua'
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                Semua Staf ({guruList.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('guru')}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                    activeTab === 'guru'
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                Dewan Guru
                            </button>
                            <button
                                onClick={() => setActiveTab('tendik')}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                    activeTab === 'tendik'
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                Tenaga Kependidikan
                            </button>
                        </div>

                        {/* Search & Jurusan Filter */}
                        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                            {jurusans.length > 0 && activeTab !== 'tendik' && (
                                <select
                                    value={selectedJurusan}
                                    onChange={(e) => setSelectedJurusan(e.target.value)}
                                    className="w-full sm:w-48 px-3 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white"
                                >
                                    <option value="semua">Semua Program Keahlian</option>
                                    {jurusans.map((j) => (
                                        <option key={j.id} value={String(j.id)}>
                                            {j.nama}
                                        </option>
                                    ))}
                                </select>
                            )}

                            <div className="w-full sm:w-64 relative">
                                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    placeholder="Cari nama atau mapel..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Guru & Tendik Grid List */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {filteredList.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
                            {filteredList.map((item) => (
                                <div
                                    key={item.id}
                                    className="group bg-white rounded-2xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1.5"
                                >
                                    {/* Photo Container */}
                                    <div className="aspect-3/4 relative overflow-hidden bg-neutral-100">
                                        {item.foto_url ? (
                                            <img
                                                src={item.foto_url}
                                                alt={item.nama_lengkap}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter group-hover:brightness-105"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-900 to-primary-700 text-white p-4 text-center">
                                                <GraduationCap className="w-16 h-16 text-gold-400 mb-2 stroke-[1.2]" />
                                                <span className="text-xs font-semibold opacity-75">{item.nama}</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-primary-900 backdrop-blur-md shadow-xs capitalize">
                                            {item.kelompok}
                                        </span>
                                    </div>

                                    {/* Info Block */}
                                    <div className="p-5 flex flex-col flex-1 justify-between text-center">
                                        <div>
                                            <h3 className="font-bold text-base text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                                                {item.nama_lengkap}
                                            </h3>

                                            <p className="text-xs font-semibold text-gold-700 mt-1">
                                                {item.jabatan}
                                            </p>

                                            {item.mapel && (
                                                <p className="text-xs text-neutral-500 mt-1.5 line-clamp-2">
                                                    Pengampu: <strong className="text-neutral-700 font-medium">{item.mapel}</strong>
                                                </p>
                                            )}

                                            {item.jurusan && (
                                                <span className="inline-block mt-2 px-2 py-0.5 rounded-md bg-neutral-100 text-[11px] text-neutral-600 font-medium">
                                                    {item.jurusan.nama}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <Users className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Data Pendidik Tidak Ditemukan</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Coba cari dengan kata kunci lain atau pilih kelompok staf yang berbeda.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
