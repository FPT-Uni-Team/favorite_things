'use client';

import { FavoriteItem } from '@/lib/types';

interface StarRatingProps {
    value: number;
    onChange?: (v: number) => void;
    readonly?: boolean;
}

export default function StarRating({ value, onChange, readonly = false }: StarRatingProps) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    disabled={readonly}
                    onClick={() => onChange?.(star)}
                    className={`text-lg transition-transform ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-125'
                        } ${star <= value ? 'text-yellow-400' : 'text-gray-600'}`}
                >
                    ★
                </button>
            ))}
        </div>
    );
}
