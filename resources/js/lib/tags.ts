/** Panjang maksimal satu tag (selaras dengan validasi backend `tags.*` max:40). */
export const TAG_MAX_LENGTH = 40;

/**
 * Pemisah antar tag: koma (ASCII, fullwidth, ideografik), titik koma,
 * baris baru, dan tab.
 */
const SEPARATOR_RE = /[,，、;；\r\n\t]+/;
const HAS_SEPARATOR_RE = /[,，、;；\r\n\t]/;

/** Karakter tak terlihat: zero-width space/non-joiner/joiner (U+200B..U+200D) dan BOM (U+FEFF). */
const INVISIBLE_RE = new RegExp(
    `[${String.fromCharCode(0x200b)}-${String.fromCharCode(0x200d)}${String.fromCharCode(0xfeff)}]`,
    'g',
);

/** Rapikan satu calon tag menjadi bentuk bersih tanpa tanda pagar. */
export function cleanTag(raw: string): string {
    let tag = raw
        .normalize('NFC')
        .replace(INVISIBLE_RE, '') // karakter tak terlihat (zero-width, BOM)
        .replace(/\s+/g, ' ') // spasi/tab ganda & non-breaking space -> satu spasi
        .trim();

    // Kupas berulang: kutip/kurung pembungkus, pagar di depan, tanda baca penutup
    let previous = '';
    while (tag !== previous) {
        previous = tag;
        tag = tag
            .replace(/^["'“”‘’`([{<]+|["'“”‘’`)\]}>]+$/g, '')
            .replace(/^[#＃]+/, '')
            .replace(/[.!?:]+$/, '')
            .trim();
    }

    return tag.slice(0, TAG_MAX_LENGTH).trim();
}

/**
 * Pecah teks bebas menjadi daftar tag.
 * - "#A,#B, #C" / "A; B" / per baris -> dipisah per pemisah
 * - "#A #B #C" (hashtag dipisah spasi, tanpa koma) -> dipisah per hashtag
 * - "Hari Guru Nasional" (frasa tanpa #) -> tetap satu tag
 */
export function parseTags(text: string): string[] {
    const parts = text.split(SEPARATOR_RE).flatMap((part) => {
        const hashtags = part.trim().match(/[#＃][^\s#＃]+/g);
        // Seluruh bagian berupa deretan hashtag -> pecah per hashtag
        if (hashtags && hashtags.length > 1 && part.replace(/[#＃][^\s#＃]+/g, '').trim() === '') {
            return hashtags;
        }
        return [part];
    });

    return parts.map(cleanTag).filter(Boolean);
}

/** Apakah teks berisi lebih dari satu tag (perlu dipecah otomatis). */
export function hasMultipleTags(text: string): boolean {
    if (HAS_SEPARATOR_RE.test(text)) return true;
    return (text.match(/[#＃][^\s#＃]+/g) ?? []).length > 1;
}

export interface MergeTagsResult {
    tags: string[];
    added: string[];
    duplicates: string[];
    overLimit: string[];
}

/** Gabungkan tag baru ke daftar yang ada: buang duplikat (case-insensitive) dan hormati batas. */
export function mergeTags(existing: string[], incoming: string[], maxTags: number): MergeTagsResult {
    const tags = [...existing];
    const seen = new Set(existing.map((t) => t.toLowerCase()));
    const added: string[] = [];
    const duplicates: string[] = [];
    const overLimit: string[] = [];

    for (const tag of incoming) {
        const key = tag.toLowerCase();
        if (seen.has(key)) {
            duplicates.push(tag);
            continue;
        }
        if (tags.length >= maxTags) {
            overLimit.push(tag);
            continue;
        }
        seen.add(key);
        tags.push(tag);
        added.push(tag);
    }

    return { tags, added, duplicates, overLimit };
}
