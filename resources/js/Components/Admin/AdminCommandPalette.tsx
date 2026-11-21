import React, { useState, useEffect, useRef } from 'react';
import { router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    FileText,
    FolderTree,
    Tag,
    Image,
    Bell,
    Calendar,
    GraduationCap,
    Users,
    Building2,
    Activity,
    Trophy,
    FileDown,
    HelpCircle,
    Quote,
    Handshake,
    Video,
    Mail,
    LayoutGrid,
    Link as LinkIcon,
    Settings,
    BarChart3,
    Network,
    UserCheck,
    History,
    Shield,
    Sparkles,
    ExternalLink,
    CornerDownLeft,
    X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CommandItem {
    id: string;
    title: string;
    description?: string;
    section: 'Konten' | 'Kesiswaan & Sekolah' | 'Interaksi & Media' | 'Sistem & Konfigurasi' | 'Aksi Cepat';
    icon: React.ComponentType<{ className?: string }>;
    href?: string;
    action?: () => void;
    keywords?: string[];
    badge?: string;
}

const COMMAND_ITEMS: CommandItem[] = [
    // Aksi Cepat
    {
        id: 'new-article',
        title: 'Tulis Artikel Baru',
        description: 'Buka editor artikel dengan asisten AI',
        section: 'Aksi Cepat',
        icon: Sparkles,
        href: '/admin/artikel/create',
        keywords: ['tulis', 'buat', 'artikel', 'post', 'berita', 'ai'],
        badge: 'AI Powered',
    },
    {
        id: 'new-agenda',
        title: 'Buat Agenda Kegiatan Baru',
        description: 'Jadwalkan acara atau kalender akademik',
        section: 'Aksi Cepat',
        icon: Calendar,
        href: '/admin/agenda/create',
        keywords: ['buat', 'agenda', 'jadwal', 'acara', 'event'],
    },
    {
        id: 'new-pengumuman',
        title: 'Buat Pengumuman Baru',
        description: 'Kirim pengumuman resmi ke portal publik',
        section: 'Aksi Cepat',
        icon: Bell,
        href: '/admin/pengumuman/create',
        keywords: ['buat', 'pengumuman', 'broadcast', 'notif'],
    },
    {
        id: 'view-site',
        title: 'Buka Website Publik',
        description: 'Lihat tampilan langsung landing page sekolah',
        section: 'Aksi Cepat',
        icon: ExternalLink,
        action: () => window.open('/', '_blank'),
        keywords: ['website', 'lihat', 'publik', 'landing', 'beranda'],
    },

    // Konten
    {
        id: 'artikel',
        title: 'Artikel & Berita',
        description: 'Kelola seluruh publikasi dan warta sekolah',
        section: 'Konten',
        icon: FileText,
        href: '/admin/artikel',
        keywords: ['artikel', 'berita', 'warta', 'post', 'blog'],
    },
    {
        id: 'kategori',
        title: 'Kategori Artikel',
        description: 'Struktur klasifikasi artikel',
        section: 'Konten',
        icon: FolderTree,
        href: '/admin/kategori',
        keywords: ['kategori', 'category', 'rubrik'],
    },
    {
        id: 'tag',
        title: 'Tag & Label',
        description: 'Kelola label dan penggabungan tag',
        section: 'Konten',
        icon: Tag,
        href: '/admin/tag',
        keywords: ['tag', 'label', 'topik'],
    },
    {
        id: 'galeri',
        title: 'Galeri Foto',
        description: 'Dokumentasi visual kegiatan sekolah',
        section: 'Konten',
        icon: Image,
        href: '/admin/galeri',
        keywords: ['galeri', 'foto', 'album', 'dokumentasi'],
    },
    {
        id: 'pengumuman',
        title: 'Pengumuman',
        description: 'Arsip pengumuman penting sekolah',
        section: 'Konten',
        icon: Bell,
        href: '/admin/pengumuman',
        keywords: ['pengumuman', 'informasi', 'edaran'],
    },
    {
        id: 'agenda',
        title: 'Agenda Sekolah',
        description: 'Kalender agenda akademik & umum',
        section: 'Konten',
        icon: Calendar,
        href: '/admin/agenda',
        keywords: ['agenda', 'kalender', 'jadwal', 'kegiatan'],
    },

    // Kesiswaan & Sekolah
    {
        id: 'jurusan',
        title: 'Program Keahlian (Jurusan)',
        description: '5 konsentrasi kejuruan unggulan',
        section: 'Kesiswaan & Sekolah',
        icon: GraduationCap,
        href: '/admin/jurusan',
        keywords: ['jurusan', 'kejuruan', 'tkj', 'tbsm', 'rpl', 'akuntansi'],
    },
    {
        id: 'guru',
        title: 'Guru & Tenaga Kependidikan',
        description: 'Daftar dewan guru dan staf sekolah',
        section: 'Kesiswaan & Sekolah',
        icon: Users,
        href: '/admin/guru',
        keywords: ['guru', 'tendik', 'staf', 'pendidik', 'pengajar'],
    },
    {
        id: 'fasilitas',
        title: 'Fasilitas Sarana Prasarana',
        description: 'Laboratorium, gedung, sarana praktik',
        section: 'Kesiswaan & Sekolah',
        icon: Building2,
        href: '/admin/fasilitas',
        keywords: ['fasilitas', 'sarpras', 'gedung', 'lab', 'bengkel'],
    },
    {
        id: 'ekstrakurikuler',
        title: 'Ekstrakurikuler',
        description: 'Minat dan bakat siswa (HW, Tapak Suci, dll)',
        section: 'Kesiswaan & Sekolah',
        icon: Activity,
        href: '/admin/ekstrakurikuler',
        keywords: ['ekstra', 'ekstrakurikuler', 'bakat', 'minat', 'tapak suci', 'hw'],
    },
    {
        id: 'prestasi',
        title: 'Prestasi Siswa & Sekolah',
        description: 'Rekam jejak kejuaraan dan penghargaan',
        section: 'Kesiswaan & Sekolah',
        icon: Trophy,
        href: '/admin/prestasi',
        keywords: ['prestasi', 'juara', 'lomba', 'award', 'penghargaan'],
    },

    // Interaksi & Media
    {
        id: 'pesan-kontak',
        title: 'Pesan Masuk (Kontak)',
        description: 'Aspirasi dan pesan dari formulir kontak',
        section: 'Interaksi & Media',
        icon: Mail,
        href: '/admin/pesan-kontak',
        keywords: ['pesan', 'kontak', 'inbox', 'aspirasi', 'email'],
    },
    {
        id: 'unduhan',
        title: 'Pusat Unduhan (Brosur / Berkas)',
        description: 'Distribusi dokumen publik dan formulir',
        section: 'Interaksi & Media',
        icon: FileDown,
        href: '/admin/unduhan',
        keywords: ['unduhan', 'download', 'brosur', 'dokumen', 'file'],
    },
    {
        id: 'faq',
        title: 'FAQ (Tanya Jawab)',
        description: 'Kumpulan pertanyaan yang sering diajukan',
        section: 'Interaksi & Media',
        icon: HelpCircle,
        href: '/admin/faq',
        keywords: ['faq', 'tanya', 'jawab', 'pertanyaan'],
    },
    {
        id: 'testimoni',
        title: 'Testimoni & Kisah Alumni',
        description: 'Bukti sosial dari siswa, ortu, dan alumni',
        section: 'Interaksi & Media',
        icon: Quote,
        href: '/admin/testimoni',
        keywords: ['testimoni', 'alumni', 'ulasan', 'review'],
    },
    {
        id: 'mitra',
        title: 'Mitra DUDI / Industri',
        description: 'Kerjasama industri dan magang kerja',
        section: 'Interaksi & Media',
        icon: Handshake,
        href: '/admin/mitra',
        keywords: ['mitra', 'industri', 'dudi', 'kerjasama', 'pkl'],
    },
    {
        id: 'video',
        title: 'Galeri Video YouTube',
        description: 'Kurasi video profil & tayangan resmi',
        section: 'Interaksi & Media',
        icon: Video,
        href: '/admin/video',
        keywords: ['video', 'youtube', 'tontonan', 'film'],
    },

    // Sistem & Konfigurasi
    {
        id: 'pengaturan',
        title: 'Pengaturan Sekolah & Situs',
        description: 'Identitas situs, kontak resmi, dan SEO',
        section: 'Sistem & Konfigurasi',
        icon: Settings,
        href: '/admin/pengaturan',
        keywords: ['pengaturan', 'setting', 'konfigurasi', 'nama sekolah', 'kontak'],
    },
    {
        id: 'statistik',
        title: 'Statistik & Indikator',
        description: 'Angka capaian dan metrik beranda',
        section: 'Sistem & Konfigurasi',
        icon: BarChart3,
        href: '/admin/statistik',
        keywords: ['statistik', 'angka', 'data', 'kpi'],
    },
    {
        id: 'struktur-organisasi',
        title: 'Bagan Struktur Organisasi',
        description: 'Pimpinan dan struktur hierarki sekolah',
        section: 'Sistem & Konfigurasi',
        icon: Network,
        href: '/admin/struktur-organisasi',
        keywords: ['struktur', 'organisasi', 'bagan', 'kepala sekolah', 'waka'],
    },
    {
        id: 'pengguna',
        title: 'Manajemen Pengguna & Staf',
        description: 'Kelola hak akses dan peran operator CMS',
        section: 'Sistem & Konfigurasi',
        icon: UserCheck,
        href: '/admin/pengguna',
        keywords: ['pengguna', 'user', 'role', 'admin', 'operator', 'akses'],
    },
    {
        id: 'konten-halaman',
        title: 'Konten Halaman Statis',
        description: 'Visi misi, sejarah, dan sambutan kepsek',
        section: 'Sistem & Konfigurasi',
        icon: LayoutGrid,
        href: '/admin/konten-halaman',
        keywords: ['halaman', 'statis', 'visi', 'misi', 'sejarah', 'sambutan'],
    },
    {
        id: 'aktivitas',
        title: 'Audit Log & Aktivitas',
        description: 'Riwayat mutasi data dan sesi login staf',
        section: 'Sistem & Konfigurasi',
        icon: History,
        href: '/admin/aktivitas',
        keywords: ['log', 'aktivitas', 'audit', 'riwayat', 'history'],
    },
    {
        id: '2fa',
        title: 'Keamanan Akun & 2FA',
        description: 'Autentikasi dua faktor TOTP Google Authenticator',
        section: 'Sistem & Konfigurasi',
        icon: Shield,
        href: '/admin/2fa',
        keywords: ['2fa', 'keamanan', 'totp', 'autentikasi', 'security'],
    },
];

export default function AdminCommandPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    // Global shortcut Ctrl+K or Cmd+K
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            } else if (e.key === 'Escape' && isOpen) {
                e.preventDefault();
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    // Focus input on open
    useEffect(() => {
        if (isOpen) {
            setSearch('');
            setSelectedIndex(0);
            setTimeout(() => {
                inputRef.current?.focus();
            }, 60);
        }
    }, [isOpen]);

    // Filter items
    const query = search.trim().toLowerCase();
    const filteredItems = COMMAND_ITEMS.filter((item) => {
        if (!query) return true;
        const inTitle = item.title.toLowerCase().includes(query);
        const inDesc = item.description?.toLowerCase().includes(query) ?? false;
        const inKeywords = item.keywords?.some((k) => k.toLowerCase().includes(query)) ?? false;
        return inTitle || inDesc || inKeywords;
    });

    // Reset selectedIndex if out of bounds
    useEffect(() => {
        setSelectedIndex(0);
    }, [search]);

    // Handle arrow navigation & enter
    const handleNavigation = (e: React.KeyboardEvent) => {
        if (filteredItems.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const selected = filteredItems[selectedIndex];
            if (selected) {
                executeItem(selected);
            }
        }
    };

    const executeItem = (item: CommandItem) => {
        setIsOpen(false);
        if (item.action) {
            item.action();
        } else if (item.href) {
            router.visit(item.href);
        }
    };

    // Scroll selected item into view
    useEffect(() => {
        if (!listRef.current) return;
        const activeEl = listRef.current.querySelector<HTMLElement>('[data-active="true"]');
        if (activeEl) {
            activeEl.scrollIntoView({ block: 'nearest' });
        }
    }, [selectedIndex]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[120] flex items-start justify-center pt-16 sm:pt-24 px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Palette Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -10 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden z-10 flex flex-col max-h-[75vh]"
                        onKeyDown={handleNavigation}
                    >
                        {/* Search Input Bar */}
                        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-100 bg-neutral-50/50">
                            <Search className="w-5 h-5 text-neutral-400 shrink-0" strokeWidth={1.75} />
                            <input
                                ref={inputRef}
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Ketik perintah atau cari modul... (misal: 'artikel', 'guru', '2fa')"
                                className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-0 border-0 p-0"
                            />
                            {search && (
                                <button
                                    onClick={() => setSearch('')}
                                    className="p-1 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                            <div className="hidden sm:flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-md bg-neutral-200/60 text-[11px] font-medium text-neutral-600">
                                <span className="text-[10px]">ESC</span>
                            </div>
                        </div>

                        {/* Results List */}
                        <div ref={listRef} className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                            {filteredItems.length === 0 ? (
                                <div className="py-12 text-center text-sm text-neutral-400">
                                    Tidak ada perintah atau menu yang cocok dengan &quot;{search}&quot;.
                                </div>
                            ) : (
                                filteredItems.map((item, index) => {
                                    const Icon = item.icon;
                                    const isSelected = index === selectedIndex;

                                    return (
                                        <button
                                            key={item.id}
                                            data-active={isSelected}
                                            onClick={() => executeItem(item)}
                                            onMouseEnter={() => setSelectedIndex(index)}
                                            className={cn(
                                                'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all duration-150',
                                                isSelected
                                                    ? 'bg-primary-50/80 text-primary-900 shadow-sm'
                                                    : 'text-neutral-700 hover:bg-neutral-50'
                                            )}
                                        >
                                            <div
                                                className={cn(
                                                    'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                                                    isSelected
                                                        ? 'bg-primary-600 text-white'
                                                        : 'bg-neutral-100 text-neutral-500'
                                                )}
                                            >
                                                <Icon className="w-4 h-4" />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className={cn('text-sm font-semibold truncate', isSelected ? 'text-primary-900' : 'text-neutral-800')}>
                                                        {item.title}
                                                    </span>
                                                    {item.badge && (
                                                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                </div>
                                                {item.description && (
                                                    <p className="text-xs text-neutral-400 truncate mt-0.5">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>

                                            <span className="text-[11px] font-medium text-neutral-400 shrink-0 px-2 py-0.5 rounded bg-neutral-100/70">
                                                {item.section}
                                            </span>

                                            {isSelected && (
                                                <CornerDownLeft className="w-3.5 h-3.5 text-primary-600 shrink-0 ml-1 opacity-70" />
                                            )}
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer Tips */}
                        <div className="px-4 py-2.5 bg-neutral-50/80 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                            <div className="flex items-center gap-3">
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 rounded bg-neutral-200 text-neutral-700 font-mono text-[10px]">↑</kbd>
                                    <kbd className="px-1.5 py-0.5 rounded bg-neutral-200 text-neutral-700 font-mono text-[10px]">↓</kbd>
                                    <span>Pilih</span>
                                </span>
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 rounded bg-neutral-200 text-neutral-700 font-mono text-[10px]">↵</kbd>
                                    <span>Buka</span>
                                </span>
                            </div>
                            <span className="text-neutral-400">SMK Muhammadiyah Bligo CMS</span>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
