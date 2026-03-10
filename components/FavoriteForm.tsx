'use client';

import { useState, useEffect } from 'react';
import { FavoriteItem, CreateFavoriteItem } from '@/lib/types';
import StarRating from '@/components/ui/StarRating';

interface FavoriteFormProps {
    initialData?: FavoriteItem | null;
    onSubmit: (data: CreateFavoriteItem) => Promise<void>;
    onCancel: () => void;
}

const CATEGORIES = ['Tool', 'Website', 'Library', 'Article', 'Video', 'Book', 'Music', 'Game', 'Other'];

export default function FavoriteForm({ initialData, onSubmit, onCancel }: FavoriteFormProps) {
    const [form, setForm] = useState({
        name: '',
        description: '',
        images: '',
        url: '',
        category: CATEGORIES[0],
        tags: '',
        rating: 3,
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialData) {
            setForm({
                name: initialData.name,
                description: initialData.description,
                images: initialData.images.join(', '),
                url: initialData.url,
                category: initialData.category,
                tags: initialData.tags.join(', '),
                rating: initialData.rating,
            });
        }
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit({
                name: form.name,
                description: form.description,
                images: form.images.split(',').map((s) => s.trim()).filter(Boolean),
                url: form.url,
                category: form.category,
                tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
                rating: form.rating,
            });
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        'w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors text-sm';

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
                <label className="block text-sm text-gray-400 mb-1">Name *</label>
                <input
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Framer Motion"
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-sm text-gray-400 mb-1">Description</label>
                <textarea
                    value={form.description}
                    rows={3}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="What makes this great?"
                    className={`${inputClass} resize-none`}
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">URL</label>
                    <input
                        type="url"
                        value={form.url}
                        onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                        placeholder="https://..."
                        className={inputClass}
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Category</label>
                    <select
                        value={form.category}
                        onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                        className={inputClass}
                    >
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c} className="bg-gray-900">
                                {c}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm text-gray-400 mb-1">Image URLs <span className="text-gray-600">(comma-separated)</span></label>
                <input
                    value={form.images}
                    onChange={(e) => setForm((f) => ({ ...f, images: e.target.value }))}
                    placeholder="https://i.imgur.com/abc.jpg, https://..."
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-sm text-gray-400 mb-1">Tags <span className="text-gray-600">(comma-separated)</span></label>
                <input
                    value={form.tags}
                    onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
                    placeholder="react, animation, ui"
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-sm text-gray-400 mb-1">Rating</label>
                <StarRating value={form.rating} onChange={(v) => setForm((f) => ({ ...f, rating: v }))} />
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
                >
                    {loading ? 'Saving...' : initialData ? 'Update' : 'Add Favorite'}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-gray-300 font-medium py-2.5 rounded-lg transition-colors text-sm"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
