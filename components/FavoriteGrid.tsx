'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FavoriteItem } from '@/lib/types';
import FavoriteCard from './FavoriteCard';

interface FavoriteGridProps {
    items: FavoriteItem[];
    onEdit: (item: FavoriteItem) => void;
    onDelete: (id: string) => void;
}

const containerVariants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.06 },
    },
};

export default function FavoriteGrid({ items, onEdit, onDelete }: FavoriteGridProps) {
    if (items.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-32 text-center"
            >
                <div className="text-6xl mb-4">✨</div>
                <p className="text-gray-400 text-lg">No favorites yet</p>
                <p className="text-gray-600 text-sm mt-1">Click the + button to add your first one</p>
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
            <AnimatePresence mode="popLayout">
                {items.map((item) => (
                    <FavoriteCard key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />
                ))}
            </AnimatePresence>
        </motion.div>
    );
}
