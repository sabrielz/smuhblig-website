import React, { useEffect, useState, KeyboardEvent, ClipboardEvent } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { cleanTag, hasMultipleTags, mergeTags, parseTags } from '@/lib/tags';

export interface TagInputProps {
    value: string[];
    onChange: (tags: string[]) => void;
    maxTags?: number;
    placeholder?: string;
    className?: string;
    error?: string;
}

/** Tombol keyboard yang menyelesaikan satu tag. */
const COMMIT_KEYS = new Set(['Enter', ',', ';', 'Tab']);

export function TagInput({
    value = [],
    onChange,
    maxTags = 10,
    placeholder = 'Tambah tag...',
    className,
    error,
}: TagInputProps) {
    const [inputValue, setInputValue] = useState('');
    const [notice, setNotice] = useState<string | null>(null);

    // Ringkasan hasil tempel hilang sendiri setelah beberapa detik
    useEffect(() => {
        if (!notice) return;
        const timer = window.setTimeout(() => setNotice(null), 4000);
        return () => window.clearTimeout(timer);
    }, [notice]);

    /** Tambahkan sejumlah tag mentah sekaligus, lalu laporkan yang dilewati. */
    const addTags = (incoming: string[], announce: boolean) => {
        if (incoming.length === 0) return;
        const result = mergeTags(value, incoming, maxTags);
        if (result.added.length > 0) onChange(result.tags);

        if (announce || result.duplicates.length > 0 || result.overLimit.length > 0) {
            const parts: string[] = [];
            if (result.added.length > 0) parts.push(`${result.added.length} tag ditambahkan`);
            if (result.duplicates.length > 0) parts.push(`${result.duplicates.length} duplikat dilewati`);
            if (result.overLimit.length > 0) parts.push(`${result.overLimit.length} melebihi batas ${maxTags} tag`);
            setNotice(parts.join(' · ') || null);
        }
    };

    const commitInput = () => {
        const tag = cleanTag(inputValue);
        setInputValue('');
        if (tag) addTags([tag], false);
    };

    const removeTag = (indexToRemove: number) => {
        onChange(value.filter((_, idx) => idx !== indexToRemove));
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.nativeEvent.isComposing) return; // jangan ganggu IME
        if (COMMIT_KEYS.has(e.key)) {
            // Tab tanpa isi tetap berpindah fokus seperti biasa
            if (e.key === 'Tab' && !inputValue.trim()) return;
            e.preventDefault();
            commitInput();
        } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
            e.preventDefault();
            removeTag(value.length - 1);
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        const pasted = e.clipboardData.getData('text');
        if (!hasMultipleTags(pasted)) return; // satu tag: biarkan tempel biasa

        e.preventDefault();
        const input = e.currentTarget;
        const start = input.selectionStart ?? inputValue.length;
        const end = input.selectionEnd ?? inputValue.length;
        const combined = inputValue.slice(0, start) + pasted + inputValue.slice(end);
        setInputValue('');
        addTags(parseTags(combined), true);
    };

    // Menangani pemisah yang masuk tanpa keydown (keyboard virtual, autocomplete, drop teks)
    const handleChange = (text: string) => {
        if (!/[,，、;；\r\n\t]/.test(text)) {
            setInputValue(text);
            return;
        }
        const segments = text.split(/[,，、;；\r\n\t]/);
        const rest = segments.pop() ?? '';
        addTags(parseTags(segments.join(',')), false);
        setInputValue(rest.trimStart());
    };

    const helpText = 'Enter, koma, atau titik koma untuk menambah tag. Bisa tempel banyak tag sekaligus.';

    return (
        <div className={cn('w-full', className)}>
            <div
                className={cn(
                    'flex flex-wrap items-center gap-1.5 p-2 rounded-xl border bg-white min-h-[46px] transition-all',
                    error
                        ? 'border-red-500 focus-within:ring-2 focus-within:ring-red-500/20'
                        : 'border-neutral-200 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/20'
                )}
            >
                {value.map((tag, idx) => (
                    <span
                        key={`${tag}-${idx}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-800 text-xs font-medium"
                    >
                        <span>#{tag}</span>
                        <button
                            type="button"
                            onClick={() => removeTag(idx)}
                            aria-label={`Hapus tag ${tag}`}
                            className="text-neutral-400 hover:text-neutral-700 transition-colors"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </span>
                ))}

                {value.length < maxTags && (
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => handleChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onPaste={handlePaste}
                        onBlur={() => {
                            if (inputValue.trim()) commitInput();
                        }}
                        placeholder={value.length === 0 ? placeholder : ''}
                        aria-label="Tambah tag"
                        className="flex-1 min-w-[120px] bg-transparent text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none px-1 py-0.5"
                    />
                )}
            </div>

            <div className="flex items-center justify-between gap-3 mt-1 text-xs text-neutral-400">
                <span role="status" aria-live="polite">
                    {error ? (
                        <span className="text-red-500">{error}</span>
                    ) : notice ? (
                        <span className="text-primary-600">{notice}</span>
                    ) : (
                        helpText
                    )}
                </span>
                <span className="shrink-0">
                    {value.length}/{maxTags}
                </span>
            </div>
        </div>
    );
}

export default TagInput;
