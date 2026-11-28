import React, { useRef, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Crop, RefreshCw, UploadCloud, X } from 'lucide-react';
import { ImageCropper } from '@/Components/UI/ImageCropper';
import { ASPECT_PRESETS } from '@/lib/imageCrop';

export interface ImageUploadCropOptions {
    /** Kunci preset rasio yang boleh dipilih (lihat ASPECT_PRESETS); default semua. */
    aspects?: string[];
    /** Rasio awal saat editor dibuka, mis. '16:9'. */
    defaultAspect?: string;
    /** Lebar maksimum hasil (px). */
    maxOutputWidth?: number;
    /** Lebar minimal yang disarankan agar tidak buram. */
    recommendedWidth?: number;
    /** Ukuran maksimum file ASLI sebelum diproses (MB). */
    sourceMaxSizeMB?: number;
}

export interface ImageUploadProps {
    value?: string; // URL of existing image
    onChange: (file: File) => void;
    aspectRatio?: string;
    className?: string;
    label?: string;
    error?: string;
    accept?: string;
    maxSizeMB?: number;
    altValue?: string;
    onAltChange?: (alt: string) => void;
    altError?: string;
    altRequired?: boolean;
    /** Aktifkan editor gambar (atur rasio, geser, zoom, putar, mode utuh tanpa potong). */
    crop?: ImageUploadCropOptions;
}

interface CropSource {
    url: string;
    name: string;
    /** true bila URL dibuat dari File lokal (perlu di-revoke). */
    local: boolean;
}

export function ImageUpload({
    value,
    onChange,
    aspectRatio = 'aspect-video',
    className,
    label,
    error,
    accept = 'image/jpeg, image/png, image/webp',
    maxSizeMB = 2,
    altValue = '',
    onAltChange,
    altError,
    altRequired = false,
    crop,
}: ImageUploadProps) {
    const [preview, setPreview] = useState<string | null>(value || null);
    const [isDragging, setIsDragging] = useState(false);
    const [fileError, setFileError] = useState<string | null>(null);
    const [cropSource, setCropSource] = useState<CropSource | null>(null);
    const [cropOpen, setCropOpen] = useState(false);
    const [appliedAspect, setAppliedAspect] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (value) {
            setPreview(value);
        }
    }, [value]);

    // Bersihkan object URL sumber saat diganti / komponen dilepas
    useEffect(() => {
        return () => {
            if (cropSource?.local) URL.revokeObjectURL(cropSource.url);
        };
    }, [cropSource]);

    const sourceLimitMB = crop ? (crop.sourceMaxSizeMB ?? 20) : maxSizeMB;

    const handleFile = (file: File) => {
        setFileError(null);

        if (!file.type.startsWith('image/')) {
            setFileError('File harus berupa gambar');
            return;
        }

        if (file.size > sourceLimitMB * 1024 * 1024) {
            setFileError(`Ukuran file maksimal ${sourceLimitMB}MB`);
            return;
        }

        if (crop) {
            setCropSource({ url: URL.createObjectURL(file), name: file.name, local: true });
            setCropOpen(true);
            return;
        }

        const objectUrl = URL.createObjectURL(file);
        setPreview(objectUrl);
        onChange(file);
    };

    const handleCropApply = (file: File, aspectKey: string) => {
        setCropOpen(false);
        if (file.size > maxSizeMB * 1024 * 1024) {
            setFileError(`Hasil masih lebih dari ${maxSizeMB}MB. Perkecil area atau gunakan gambar lain.`);
            return;
        }
        setFileError(null);
        setAppliedAspect(aspectKey);
        setPreview(URL.createObjectURL(file));
        onChange(file);
    };

    const openPicker = () => fileInputRef.current?.click();

    /** Buka editor lagi: pakai file sumber terakhir, atau gambar yang sudah tersimpan. */
    const reopenCropper = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!cropSource && preview) {
            setCropSource({ url: preview, name: 'gambar', local: false });
        }
        setCropOpen(true);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
            e.dataTransfer.clearData();
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
        // Izinkan memilih file yang sama lagi
        e.target.value = '';
    };

    const handleRemove = (e: React.MouseEvent) => {
        e.stopPropagation();
        setPreview(null);
        setCropSource(null);
        setAppliedAspect(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const displayError = error || fileError;
    const appliedPreset = ASPECT_PRESETS.find((p) => p.key === appliedAspect);
    // Pratinjau mengikuti rasio hasil editor; rasio "Asli" tampil utuh tanpa bingkai tetap
    const frameClass = appliedPreset ? appliedPreset.className : aspectRatio;
    const naturalFrame = appliedPreset !== undefined && appliedPreset.ratio === null;

    return (
        <div className={cn('w-full', className)}>
            {label && (
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    {label}
                </label>
            )}

            <div
                className={cn(
                    'relative overflow-hidden rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer group',
                    naturalFrame && preview ? 'min-h-32' : frameClass,
                    isDragging
                        ? 'border-primary-600 bg-primary-50/50'
                        : 'border-neutral-300 hover:border-primary-600 hover:bg-neutral-50',
                    displayError ? 'border-red-500 hover:border-red-600' : ''
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={openPicker}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleChange}
                    accept={accept}
                    className="hidden"
                />

                {preview ? (
                    <div className={cn(naturalFrame ? 'relative w-full' : 'absolute inset-0 w-full h-full', 'bg-neutral-100')}>
                        <img
                            src={preview}
                            alt="Preview"
                            className={cn(
                                'w-full',
                                naturalFrame ? 'h-auto max-h-96 object-contain' : crop ? 'h-full object-contain' : 'h-full object-cover',
                            )}
                        />
                        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            {crop && (
                                <button
                                    type="button"
                                    onClick={reopenCropper}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-semibold text-neutral-800 shadow hover:bg-neutral-100 transition-colors"
                                >
                                    <Crop className="w-4 h-4" />
                                    Atur
                                </button>
                            )}
                            {crop && (
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openPicker();
                                    }}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-semibold text-neutral-800 shadow hover:bg-neutral-100 transition-colors"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    Ganti
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={handleRemove}
                                aria-label="Hapus gambar"
                                className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-neutral-500">
                        <div className="w-12 h-12 mb-4 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 group-hover:bg-primary-600/10 group-hover:text-primary-600 transition-colors">
                            <UploadCloud className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-medium text-neutral-700 mb-1">
                            Klik atau drag & drop gambar ke sini
                        </p>
                        <p className="text-xs text-neutral-500">
                            {crop
                                ? `JPG, PNG, WEBP (maks. ${sourceLimitMB}MB) · bisa diatur rasio, posisi & zoom`
                                : `SVG, PNG, JPG, WEBP (Max. ${maxSizeMB}MB)`}
                        </p>
                    </div>
                )}
            </div>

            {displayError && (
                <p className="mt-1.5 text-sm text-red-600">{displayError}</p>
            )}

            {crop && (
                <ImageCropper
                    isOpen={cropOpen}
                    src={cropSource?.url ?? null}
                    fileName={cropSource?.name ?? 'gambar'}
                    aspects={crop.aspects}
                    defaultAspect={appliedAspect ?? crop.defaultAspect ?? '16:9'}
                    maxOutputWidth={crop.maxOutputWidth}
                    recommendedWidth={crop.recommendedWidth}
                    maxBytes={maxSizeMB * 1024 * 1024}
                    onCancel={() => setCropOpen(false)}
                    onApply={handleCropApply}
                />
            )}

            {/* Alt Text Field (BR-031) */}
            {onAltChange && (
                <div className="mt-3">
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        Alt Text (Aksesibilitas / Deskripsi Gambar)
                        {altRequired && <span className="text-red-500 ml-0.5">*</span>}
                    </label>
                    <input
                        type="text"
                        maxLength={150}
                        value={altValue}
                        onChange={(e) => onAltChange(e.target.value)}
                        placeholder="Deskripsi singkat gambar untuk pembaca layar (maks 150 karakter)..."
                        className={cn(
                            'block w-full rounded-lg border border-neutral-300 text-xs py-2 px-3 shadow-xs transition-colors',
                            'focus:border-primary-600 focus:ring-1 focus:ring-primary-600',
                            altError ? 'border-red-500' : ''
                        )}
                    />
                    <div className="flex justify-between items-center mt-1 text-[11px] text-neutral-400">
                        {altError ? (
                            <span className="text-red-600 font-medium">{altError}</span>
                        ) : (
                            <span>Wajib diisi sesuai BR-031 untuk aksesibilitas web.</span>
                        )}
                        <span>{altValue.length}/150</span>
                    </div>
                </div>
            )}
        </div>
    );
}
