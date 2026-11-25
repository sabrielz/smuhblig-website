import { Link, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    FileText,
    Image as ImageIcon,
    Bell,
    BookOpen,
    Link as LinkIcon,
    Users,
    Settings,
    LogOut,
    X,
    Network,
    BarChart3,
    CalendarDays,
    PencilLine,
    Mail,
    FolderTree,
    Tag,
    UserCircle,
    GraduationCap,
    Building2,
    Activity,
    Trophy,
    FileDown,
    HelpCircle,
    Quote,
    Handshake,
    Video,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SharedProps } from "@/types";
import { useEffect } from "react";

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export default function AdminSidebar({ isOpen, setIsOpen }: SidebarProps) {
    const { url, props } = usePage<SharedProps>();
    const user = props.auth.user;

    // Tutup sidebar di mobile setiap kali url berubah
    useEffect(() => {
        setIsOpen(false);
    }, [url, setIsOpen]);

    // Mencegah scroll body saat menu mobile terbuka
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const pesanBaruCount = props.pesan_baru_count ?? 0;

    const navGroups = [
        {
            label: null,
            items: [
                {
                    label: "Dashboard",
                    href: "/admin/dashboard",
                    icon: LayoutDashboard,
                    badge: null,
                },
            ],
        },
        {
            label: 'Konten',
            items: [
                { label: 'Artikel', href: '/admin/artikel', icon: FileText, badge: null },
                ...(user?.is_admin || user?.roles?.includes('editor')
                    ? [
                        { label: 'Kategori', href: '/admin/kategori', icon: FolderTree, badge: null },
                        { label: 'Tag', href: '/admin/tag', icon: Tag, badge: null },
                    ]
                    : []),
                ...(user?.can?.kelola_galeri ? [
                    { label: 'Galeri Foto', href: '/admin/galeri', icon: ImageIcon, badge: null },
                    { label: 'Galeri Video', href: '/admin/video', icon: Video, badge: null },
                ] : []),
                ...(user?.is_admin || user?.roles?.includes('editor')
                    ? [{ label: 'Pustaka Media', href: '/admin/media', icon: ImageIcon, badge: null }]
                    : []),
                ...(user?.can?.kelola_pengumuman ? [{ label: 'Pengumuman', href: '/admin/pengumuman', icon: Bell, badge: null }] : []),
                { label: 'Konten Halaman', href: '/admin/konten/beranda', icon: PencilLine, badge: null },
                {
                    label: 'Pesan Masuk',
                    href: '/admin/pesan',
                    icon: Mail,
                    badge: pesanBaruCount > 0 ? pesanBaruCount : null,
                },
            ],
        },
        {
            label: "Sekolah",
            items: [
                { label: "Jurusan", href: "/admin/jurusan", icon: BookOpen, badge: null },
                ...(user?.is_admin || user?.roles?.includes('editor')
                    ? [
                        { label: "Guru & Tendik", href: "/admin/guru", icon: GraduationCap, badge: null },
                        { label: "Fasilitas", href: "/admin/fasilitas", icon: Building2, badge: null },
                        { label: "Ekstrakurikuler", href: "/admin/ekstrakurikuler", icon: Activity, badge: null },
                        { label: "Prestasi", href: "/admin/prestasi", icon: Trophy, badge: null },
                    ]
                    : []),
                ...(user?.is_admin
                    ? [
                        { label: "Struktur Organisasi", href: "/admin/struktur-organisasi", icon: Network, badge: null },
                        { label: "Statistik Beranda", href: "/admin/statistik", icon: BarChart3, badge: null },
                    ]
                    : []),
                ...(user?.is_admin || user?.roles?.includes('editor')
                    ? [
                        { label: "Unduhan Dokumen", href: "/admin/unduhan", icon: FileDown, badge: null },
                        { label: "FAQ (Tanya Jawab)", href: "/admin/faq", icon: HelpCircle, badge: null },
                        { label: "Testimoni", href: "/admin/testimoni", icon: Quote, badge: null },
                        { label: "Mitra Industri", href: "/admin/mitra", icon: Handshake, badge: null },
                    ]
                    : []),
                ...(user?.can?.kelola_agenda ? [{ label: "Agenda", href: "/admin/agenda", icon: CalendarDays, badge: null }] : []),
                ...(user?.is_admin ? [{ label: "Tautan", href: "/admin/tautan", icon: LinkIcon, badge: null }] : []),
            ],
        },
        {
            label: "Sistem",
            items: [
                {
                    label: "Profil Saya",
                    href: "/admin/profil",
                    icon: UserCircle,
                    badge: null,
                },
                ...(user?.is_admin
                    ? [
                          {
                              label: "Pengguna",
                              href: "/admin/pengguna",
                              icon: Users,
                              badge: null,
                          },
                          {
                              label: "Pengaturan",
                              href: "/admin/pengaturan",
                              icon: Settings,
                              badge: null,
                          },
                          {
                              label: "Log Aktivitas",
                              href: "/admin/aktivitas",
                              icon: Activity,
                              badge: null,
                          },
                      ]
                    : []),
            ],
        },
    ];

    const isActive = (href: string) => {
        if (
            href === '/admin/dashboard' &&
            (url === '/admin' || url === '/admin/dashboard')
        )
            return true;
        // Khusus: Konten Halaman — semua /admin/konten/* dianggap aktif
        if (href === '/admin/konten/beranda' && url.startsWith('/admin/konten/')) {
            return true;
        }
        return url.startsWith(href);
    };

    return (
        <>
            {/* Backdrop untuk mobile dengan CSS murni agar tidak ada hydration error */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ease-in-out",
                    isOpen ? "opacity-100 visible" : "opacity-0 invisible",
                )}
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
            />

            <aside
                className={cn(
                    "w-[240px] fixed inset-y-0 left-0 bg-primary-900 flex flex-col pt-6 pb-4 z-50 transition-transform duration-300 ease-in-out will-change-transform",
                    isOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0",
                )}
            >
                <div className="px-6 mb-6 flex items-center justify-between">
                    <Link
                        href="/admin/dashboard"
                        className="flex items-center gap-3"
                    >
                        <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center shrink-0">
                            <span className="text-white font-bold text-lg leading-none">
                                M
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white font-bold text-sm leading-tight tracking-wide">
                                CMS Admin
                            </span>
                            <span className="text-white/60 text-xs">
                                SMK Muh Bligo
                            </span>
                        </div>
                    </Link>

                    {/* Tombol Close hanya di mobile */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden text-white/50 hover:text-white p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
                        aria-label="Tutup menu"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="h-px bg-white/10 mx-6 mb-6" />

                <div className="flex-1 overflow-y-auto px-4 custom-scrollbar">
                    {navGroups.map((group, groupIdx) => (
                        <div key={groupIdx} className="mb-6">
                            {group.label && (
                                <h3 className="px-4 mb-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
                                    {group.label}
                                </h3>
                            )}
                            <nav className="flex flex-col gap-1">
                                {group.items.map((item, itemIdx) => {
                                    const active = isActive(item.href);
                                    const Icon = item.icon;

                                    return (
                                        <Link
                                            key={itemIdx}
                                            href={item.href}
                                            className={cn(
                                                "flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors min-h-[44px]",
                                                "text-sm font-medium",
                                                active
                                                    ? "text-white bg-white/20 border-l-[3px] border-gold-500"
                                                    : "text-white/70 hover:text-white hover:bg-white/10 border-l-[3px] border-transparent",
                                            )}
                                        >
                                            <Icon
                                                className={cn(
                                                    "w-4 h-4 shrink-0",
                                                    active
                                                        ? "text-gold-500"
                                                        : "opacity-70",
                                                )}
                                                strokeWidth={1.5}
                                            />
                                            <span className="flex-1 truncate">{item.label}</span>
                                            {item.badge != null && item.badge > 0 && (
                                                <span className="ml-auto inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-blue-500 text-white text-[10px] font-bold leading-none">
                                                    {item.badge > 99 ? '99+' : item.badge}
                                                </span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>
                    ))}
                </div>

                <div className="px-4 mt-auto">
                    <div className="h-px bg-white/10 mb-4 mx-2" />
                    <div className="flex items-center justify-between px-2 py-2">
                        <div className="flex items-center gap-3 overflow-hidden">
                            {user?.avatar_url ? (
                                <img
                                    src={user.avatar_url}
                                    alt={user.name}
                                    className="w-8 h-8 rounded-full object-cover shrink-0"
                                />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                    <span className="text-white text-xs font-medium">
                                        {user?.name?.charAt(0) || "U"}
                                    </span>
                                </div>
                            )}
                            <div className="flex flex-col overflow-hidden">
                                <span className="text-white text-sm font-medium truncate max-w-[120px]">
                                    {user?.name || "Administrator"}
                                </span>
                                <span className="text-white/50 text-xs truncate max-w-[120px]">
                                    {user?.role || "Admin"}
                                </span>
                            </div>
                        </div>

                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="text-white/50 hover:text-white p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md hover:bg-white/10 transition-colors shrink-0"
                            title="Keluar"
                        >
                            <LogOut className="w-4 h-4" strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>
            </aside>
        </>
    );
}
