import { router } from '@inertiajs/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with clsx.
 * Handles conditional classes and resolves Tailwind conflicts.
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-primary-600', className)
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/**
 * Format a date to Indonesian locale string.
 */
export function formatDate(date: string | Date, locale: string = 'id-ID'): string {
    return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(date));
}

/**
 * Format a date with relative time (e.g., "2 hari yang lalu").
 */
export function formatRelativeDate(date: string | Date, locale: string = 'id-ID'): string {
    const now = new Date();
    const target = new Date(date);
    const diffMs = now.getTime() - target.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

    if (diffDays === 0) return rtf.format(0, 'day');
    if (diffDays < 7) return rtf.format(-diffDays, 'day');
    if (diffDays < 30) return rtf.format(-Math.floor(diffDays / 7), 'week');
    if (diffDays < 365) return rtf.format(-Math.floor(diffDays / 30), 'month');
    return rtf.format(-Math.floor(diffDays / 365), 'year');
}

/**
 * Truncate text to a specified length with ellipsis.
 */
export function truncate(text: string, length: number): string {
    if (text.length <= length) return text;
    return text.slice(0, length).trimEnd() + '…';
}

/**
 * Generate initials from a full name.
 */
export function getInitials(name: string): string {
    return name
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

export interface PageMeta {
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    per_page: number;
}

/** Ambil metadata paginasi dari bentuk Resource collection (meta) maupun paginator datar. */
export function pageMeta(p: unknown): PageMeta {
    const o = p as { meta?: PageMeta } & Partial<PageMeta>;
    return (o.meta ?? o) as PageMeta;
}

/** Pindah ke halaman paginasi tertentu sambil mempertahankan query string aktif. */
export function visitPage(page: number): void {
    const query = Object.fromEntries(new URLSearchParams(window.location.search));
    router.get(window.location.pathname, { ...query, page }, { preserveState: true });
}

/**
 * Normalisasi path berkas publik menjadi URL absolut-root.
 * Menerima "storage/x.png", "/storage/x.png", "x.png" (relatif ke /storage), atau URL penuh.
 */
export function storageUrl(path: string | null | undefined): string {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
    const clean = path.replace(/^\/+/, '');
    return clean.startsWith('storage/') ? `/${clean}` : `/storage/${clean}`;
}

/**
 * Ubah teks bebas menjadi slug URL (huruf kecil, angka, tanda hubung).
 * `final` = false mempertahankan tanda hubung di akhir agar nyaman saat mengetik.
 */
export function slugify(text: string, final = true): string {
    const slug = text
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/-{2,}/g, '-')
        .replace(/^-+/, '')
        .slice(0, 200);

    return final ? slug.replace(/-+$/, '') : slug;
}
