'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { FavoriteItem, CreateFavoriteItem } from '@/lib/types';
import Badge from '@/components/ui/Badge';
import StarRating from '@/components/ui/StarRating';
import Modal from '@/components/ui/Modal';
import FavoriteForm from '@/components/FavoriteForm';

// Dynamically import Scene3D to avoid SSR issues with Three.js
const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false });

export default function ItemDetailPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const [item, setItem] = useState<FavoriteItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [editOpen, setEditOpen] = useState(false);

    useEffect(() => {
        fetch(`/api/items/${params.id}`)
            .then((r) => r.json())
            .then(setItem)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [params.id]);

    const handleUpdate = async (data: CreateFavoriteItem) => {
        const res = await fetch(`/api/items/${params.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        const updated = await res.json();
        setItem(updated);
        setEditOpen(false);
    };

    const handleDelete = async () => {
        if (!confirm('Delete this favorite?')) return;
        await fetch(`/api/items/${params.id}`, { method: 'DELETE' });
        router.push('/');
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-48">
                <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!item) {
        return (
            <div className="text-center py-32">
                <p className="text-gray-400 text-xl">Item not found</p>
                <Link href="/" className="text-violet-400 hover:underline mt-4 inline-block">← Back to list</Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
                {/* Back */}
                <Link href="/" className="text-gray-500 hover:text-white text-sm transition-colors">← Back</Link>

                {/* 3D Scene */}
                <div className="rounded-2xl overflow-hidden ring-1 ring-white/10">
                    <Scene3D name={item.name} />
                </div>

                {/* Info Card */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                            <h1 className="text-2xl font-bold text-white">{item.name}</h1>
                            <div className="flex items-center gap-2 mt-1">
                                <Badge label={item.category} variant="category" />
                                <StarRating value={item.rating} readonly />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {item.url && (
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-xl text-sm font-medium transition-colors"
                                >
                                    🔗 Visit
                                </a>
                            )}
                            <button
                                onClick={() => setEditOpen(true)}
                                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl text-sm font-medium transition-colors"
                            >
                                ✏️ Edit
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-sm font-medium transition-colors"
                            >
                                🗑️
                            </button>
                        </div>
                    </div>

                    {/* Description */}
                    {item.description && (
                        <p className="text-gray-300 leading-relaxed">{item.description}</p>
                    )}

                    {/* Tags */}
                    {item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {item.tags.map((tag) => <Badge key={tag} label={tag} variant="tag" />)}
                        </div>
                    )}

                    {/* Images Gallery */}
                    {item.images.length > 1 && (
                        <div className="grid grid-cols-3 gap-2 mt-2">
                            {item.images.slice(1).map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt={`${item.name} image ${i + 2}`}
                                    className="w-full aspect-video object-cover rounded-xl"
                                />
                            ))}
                        </div>
                    )}

                    {/* Meta */}
                    <div className="pt-3 border-t border-white/5 text-xs text-gray-600 flex gap-4 flex-wrap">
                        <span>Created: {new Date(item.created_at).toLocaleDateString()}</span>
                        <span>Updated: {new Date(item.updated_at).toLocaleDateString()}</span>
                    </div>
                </div>
            </motion.div>

            <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Edit Favorite">
                <FavoriteForm initialData={item} onSubmit={handleUpdate} onCancel={() => setEditOpen(false)} />
            </Modal>
        </div>
    );
}
