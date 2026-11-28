import { describe, it, expect } from 'vitest';
import { baseScale, clampOffset, clampZoom, outputSize, rotatedSize, type CropState } from './imageCrop';

const portrait = { width: 1000, height: 2000 };
const viewport = { width: 800, height: 450 }; // 16:9

const state = (patch: Partial<CropState> = {}): CropState => ({
    aspect: 16 / 9,
    mode: 'cover',
    background: 'blur',
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    rotation: 0,
    flipX: false,
    ...patch,
});

describe('imageCrop geometry', () => {
    it('menukar lebar/tinggi saat diputar 90 derajat', () => {
        expect(rotatedSize(portrait, 1)).toEqual({ width: 2000, height: 1000 });
        expect(rotatedSize(portrait, 2)).toEqual(portrait);
    });

    it('cover menutupi viewport, contain memuat utuh', () => {
        expect(baseScale(portrait, viewport, 'cover')).toBeCloseTo(0.8); // 800/1000
        expect(baseScale(portrait, viewport, 'contain')).toBeCloseTo(0.225); // 450/2000
    });

    it('membatasi zoom', () => {
        expect(clampZoom(0.2)).toBe(1);
        expect(clampZoom(9)).toBe(4);
    });

    it('mode cover: tidak boleh menggeser hingga muncul area kosong', () => {
        // tinggi tampil = 2000*0.8 = 1600 -> sisa vertikal (1600-450)/2 = 575; horizontal 0
        const r = clampOffset(state({ offsetX: 300, offsetY: -9999 }), portrait, viewport);
        expect(r.offsetX).toBeCloseTo(0);
        expect(r.offsetY).toBeCloseTo(-575);
    });

    it('mode contain: gambar tetap di dalam bingkai', () => {
        // lebar tampil = 1000*0.225 = 225 -> ruang gerak horizontal (800-225)/2 = 287.5
        const r = clampOffset(state({ mode: 'contain', offsetX: 9999, offsetY: 50 }), portrait, viewport);
        expect(r.offsetX).toBeCloseTo(287.5);
        expect(r.offsetY).toBeCloseTo(0);
    });

    it('ukuran keluaran mengikuti piksel sumber dan dibatasi lebar maksimum', () => {
        expect(outputSize(state(), portrait, viewport, 1920)).toEqual({ width: 1000, height: 563 });
        expect(outputSize(state({ zoom: 2 }), portrait, viewport, 1920)).toEqual({ width: 500, height: 281 });
        expect(outputSize(state(), { width: 6000, height: 4000 }, viewport, 1920).width).toBe(1920);
    });
});
