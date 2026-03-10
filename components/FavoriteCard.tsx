'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FavoriteItem } from '@/lib/types';
import Badge from '@/components/ui/Badge';
import StarRating from '@/components/ui/StarRating';

interface FavoriteCardProps {
    item: FavoriteItem;
    onEdit: (item: FavoriteItem) => void;
    onDelete: (id: string) => void;
}

export default function FavoriteCard({ item, onEdit, onDelete }: FavoriteCardProps) {
    const thumb = item.images?.[0];

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm"
        >
            {/* Glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-violet-600/10 via-transparent to-cyan-600/10 rounded-2xl" />

            {/* Thumbnail */}
            <div className="relative h-36 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                {thumb ? (
                    <img
                        src={thumb}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl select-none">
                        {item.category === 'Tool' ? '🔧' : item.category === 'Website' ? '🌐' : item.category === 'Book' ? '📚' : '⭐'}
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                    <Link href={`/items/${item.id}`} className="hover:text-violet-400 transition-colors">
                        <h3 className="font-semibold text-white text-sm leading-snug line-clamp-1">{item.name}</h3>
                    </Link>
                    <Badge label={item.category} variant="category" />
                </div>

                <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">{item.description}</p>

                <div className="flex flex-wrap gap-1 mt-1">
                    {item.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} label={tag} variant="tag" />
                    ))}
                    {item.tags.length > 3 && (
                        <span className="text-xs text-gray-600">+{item.tags.length - 3}</span>
                    )}
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-white/5 mt-1">
                    <StarRating value={item.rating} readonly />
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={() => onEdit(item)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-violet-500/20 text-gray-400 hover:text-violet-400 transition-colors text-xs"
                            title="Edit"
                        >
                            ✏️
                        </button>
                        {item.url && (
                            <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-colors text-xs"
                                title="Visit"
                            >
                                🔗
                            </a>
                        )}
                        <button
                            onClick={() => onDelete(item.id)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors text-xs"
                            title="Delete"
                        >
                            🗑️
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
