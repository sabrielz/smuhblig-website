import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { TagInput } from './TagInput';

describe('TagInput component', () => {
    it('renders existing tags', () => {
        render(<TagInput value={['prestasi', 'sekolah']} onChange={vi.fn()} />);

        expect(screen.getByText('#prestasi')).toBeDefined();
        expect(screen.getByText('#sekolah')).toBeDefined();
    });

    it('adds new tag on Enter key and trims hash', () => {
        const handleChange = vi.fn();
        render(<TagInput value={['berita']} onChange={handleChange} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: '#lomba' } });
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

        expect(handleChange).toHaveBeenCalledWith(['berita', 'lomba']);
    });

    it('prevents adding duplicate tags (case insensitive)', () => {
        const handleChange = vi.fn();
        render(<TagInput value={['prestasi']} onChange={handleChange} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'PRESTASI' } });
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

        expect(handleChange).not.toHaveBeenCalled();
    });

    it('removes tag on click close button', () => {
        const handleChange = vi.fn();
        render(<TagInput value={['prestasi', 'smk']} onChange={handleChange} />);

        const removeButtons = screen.getAllByRole('button');
        fireEvent.click(removeButtons[0]);

        expect(handleChange).toHaveBeenCalledWith(['smk']);
    });

    it('removes last tag on Backspace when input is empty', () => {
        const handleChange = vi.fn();
        render(<TagInput value={['prestasi', 'smk']} onChange={handleChange} />);

        const input = screen.getByRole('textbox');
        fireEvent.keyDown(input, { key: 'Backspace', code: 'Backspace' });

        expect(handleChange).toHaveBeenCalledWith(['prestasi']);
    });

    it('memecah tag otomatis saat banyak tag ditempel', () => {
        const handleChange = vi.fn();
        render(<TagInput value={['BeritaSekolah']} onChange={handleChange} />);

        const input = screen.getByRole('textbox');
        fireEvent.paste(input, {
            clipboardData: {
                getData: () => '#HariGuruNasional2026, #HGN2026,#SMKMuhammadiyahBligo,#BeritaSekolah,#PendidikanPekalongan',
            },
        });

        expect(handleChange).toHaveBeenCalledWith([
            'BeritaSekolah',
            'HariGuruNasional2026',
            'HGN2026',
            'SMKMuhammadiyahBligo',
            'PendidikanPekalongan',
        ]);
        expect(screen.getByText(/4 tag ditambahkan · 1 duplikat dilewati/)).toBeDefined();
    });

    it('memecah tag saat pemisah masuk lewat perubahan nilai (keyboard virtual)', () => {
        const handleChange = vi.fn();
        render(<TagInput value={[]} onChange={handleChange} />);

        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { value: '#Satu, #Dua, Tig' } });

        expect(handleChange).toHaveBeenCalledWith(['Satu', 'Dua']);
        expect(input.value).toBe('Tig');
    });

    it('menambah tag dengan titik koma', () => {
        const handleChange = vi.fn();
        render(<TagInput value={[]} onChange={handleChange} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'Lomba' } });
        fireEvent.keyDown(input, { key: ';', code: 'Semicolon' });

        expect(handleChange).toHaveBeenCalledWith(['Lomba']);
    });
});

