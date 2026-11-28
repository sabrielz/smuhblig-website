<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

return new class extends Migration
{
    /**
     * Ganti slug "untitled*" (bug generator slug lama) dengan slug dari judul ID.
     */
    public function up(): void
    {
        $articles = DB::table('articles')
            ->where('slug', 'like', 'untitled%')
            ->orderBy('id')
            ->get(['id']);

        foreach ($articles as $article) {
            $title = DB::table('article_translations')
                ->where('article_id', $article->id)
                ->where('locale', 'id')
                ->value('title');

            $base = rtrim(Str::limit(Str::slug((string) $title), 200, ''), '-') ?: 'artikel';
            $slug = $base;
            $suffix = 2;

            while (DB::table('articles')->where('slug', $slug)->where('id', '!=', $article->id)->exists()) {
                $slug = "{$base}-{$suffix}";
                $suffix++;
            }

            DB::table('articles')->where('id', $article->id)->update(['slug' => $slug]);
        }
    }

    public function down(): void
    {
        // Tidak dapat dikembalikan: slug lama "untitled*" tidak bermakna.
    }
};
