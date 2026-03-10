'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchBarProps {
    value: string;
    onChange: (v: string) => void;
    category: string;
    onCategoryChange: (v: string) => void;
    categories: string[];
}

export default function SearchBar({ value, onChange, category, onCategoryChange, categories }: SearchBarProps) {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const options = ['All Categories', ...categories];
    const displayLabel = category || 'All Categories';

    return (
        <div className="flex flex-col sm:flex-row gap-3">
            {/* Search input */}
            <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">🔍</span>
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Search by name, description, or tag..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors text-sm"
                />
            </div>

            {/* Custom category dropdown */}
            <div ref={dropdownRef} className="relative min-w-[160px]">
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${open
                            ? 'bg-violet-600/20 border-violet-500/60 text-violet-300'
                            : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                        }`}
                >
                    <span className="truncate">{displayLabel}</span>
                    <motion.span
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-xs opacity-60 flex-shrink-0"
                    >
                        ▼
                    </motion.span>
                </button>

                <AnimatePresence>
                    {open && (
                        <motion.ul
                            initial={{ opacity: 0, y: -8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.97 }}
                            transition={{ duration: 0.15, ease: 'easeOut' }}
                            className="absolute z-50 top-full mt-2 w-full bg-gray-900/95 backdrop-blur-sm border border-white/10 rounded-xl shadow-2xl shadow-black/40 overflow-hidden"
                        >
                            {options.map((opt) => {
                                const val = opt === 'All Categories' ? '' : opt;
                                const isActive = category === val;
                                return (
                                    <li key={opt}>
                                        <button
                                            type="button"
                                            onClick={() => { onCategoryChange(val); setOpen(false); }}
                                            className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 transition-colors ${isActive
                                                    ? 'bg-violet-600/25 text-violet-300'
                                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                                }`}
                                        >
                                            <span
                                                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-opacity ${isActive ? 'bg-violet-400 opacity-100' : 'opacity-0'
                                                    }`}
                                            />
                                            {opt}
                                        </button>
                                    </li>
                                );
                            })}
                        </motion.ul>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
