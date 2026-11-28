import { describe, it, expect } from 'vitest';
import { cn, truncate, slugify, storageUrl } from './utils';

describe('utils', () => {
    describe('cn', () => {
        it('merges class names correctly', () => {
            expect(cn('px-4', 'py-2')).toBe('px-4 py-2');
        });

        it('handles conditional classes and resolves conflicts', () => {
            expect(cn('px-2', false, 'px-4')).toBe('px-4');
        });
    });

    describe('truncate', () => {
        it('returns original string if length is within limit', () => {
            expect(truncate('Hello World', 20)).toBe('Hello World');
        });

        it('truncates and appends ellipsis if text exceeds limit', () => {
            expect(truncate('Hello World', 5)).toBe('Hello…');
        });
    });
});

describe('slugify', () => {
    it('membuat slug dari judul berbahasa Indonesia', () => {
        expect(slugify('Juara 1 LKS: Teknik & Bisnis!')).toBe('juara-1-lks-teknik-bisnis');
        expect(slugify('  Café   Résumé  ')).toBe('cafe-resume');
    });

    it('mempertahankan tanda hubung akhir saat mengetik', () => {
        expect(slugify('judul-', false)).toBe('judul-');
        expect(slugify('judul-')).toBe('judul');
    });
});

describe('storageUrl', () => {
    it('tidak menggandakan prefix storage', () => {
        expect(storageUrl('storage/settings/a.png')).toBe('/storage/settings/a.png');
        expect(storageUrl('/storage/settings/a.png')).toBe('/storage/settings/a.png');
        expect(storageUrl('settings/a.png')).toBe('/storage/settings/a.png');
        expect(storageUrl('https://cdn.test/a.png')).toBe('https://cdn.test/a.png');
        expect(storageUrl(null)).toBe('');
    });
});
