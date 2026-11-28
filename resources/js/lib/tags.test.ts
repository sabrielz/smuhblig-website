import { describe, it, expect } from 'vitest';
import { cleanTag, hasMultipleTags, mergeTags, parseTags } from './tags';

describe('parseTags', () => {
    it('memecah hashtag berpemisah koma tanpa spasi', () => {
        expect(
            parseTags('#HariGuruNasional2026,#HGN2026,#SMKMuhammadiyahBligo,#BeritaSekolah,#PendidikanPekalongan'),
        ).toEqual(['HariGuruNasional2026', 'HGN2026', 'SMKMuhammadiyahBligo', 'BeritaSekolah', 'PendidikanPekalongan']);
    });

    it('menangani spasi setelah koma, koma ganda, dan koma di ujung', () => {
        expect(parseTags(' #A , #B,, #C ,')).toEqual(['A', 'B', 'C']);
    });

    it('mendukung titik koma, baris baru, tab, dan koma fullwidth', () => {
        expect(parseTags('satu;dua\ntiga\tempat，lima、enam')).toEqual(['satu', 'dua', 'tiga', 'empat', 'lima', 'enam']);
    });

    it('memecah hashtag yang hanya dipisah spasi', () => {
        expect(parseTags('#HGN2026 #BeritaSekolah   #SMK')).toEqual(['HGN2026', 'BeritaSekolah', 'SMK']);
    });

    it('mempertahankan frasa tanpa tanda pagar sebagai satu tag', () => {
        expect(parseTags('Hari Guru Nasional, Berita Sekolah')).toEqual(['Hari Guru Nasional', 'Berita Sekolah']);
    });

    it('membuang pagar ganda, kutip, tanda baca akhir, dan karakter tak terlihat', () => {
        expect(parseTags(`##Prestasi, "Lomba", (Juara)!, ${String.fromCharCode(0x200b)}Kegiatan.`)).toEqual(['Prestasi', 'Lomba', 'Juara', 'Kegiatan']);
    });

    it('mengabaikan potongan kosong', () => {
        expect(parseTags(' , ; # ,')).toEqual([]);
    });
});

describe('cleanTag', () => {
    it('merapikan spasi ganda dan memotong ke 40 karakter', () => {
        expect(cleanTag('  #Hari   Guru  ')).toBe('Hari Guru');
        expect(cleanTag('#' + 'a'.repeat(60))).toHaveLength(40);
    });
});

describe('hasMultipleTags', () => {
    it('mendeteksi teks berisi banyak tag', () => {
        expect(hasMultipleTags('#A,#B')).toBe(true);
        expect(hasMultipleTags('#A #B')).toBe(true);
        expect(hasMultipleTags('#HariGuru')).toBe(false);
        expect(hasMultipleTags('Hari Guru')).toBe(false);
    });
});

describe('mergeTags', () => {
    it('membuang duplikat (case-insensitive) dan menghormati batas', () => {
        const res = mergeTags(['Sekolah'], ['sekolah', 'A', 'B', 'a'], 2);
        expect(res.tags).toEqual(['Sekolah', 'A']);
        expect(res.added).toEqual(['A']);
        expect(res.duplicates).toEqual(['sekolah', 'a']);
        expect(res.overLimit).toEqual(['B']);
    });
});
