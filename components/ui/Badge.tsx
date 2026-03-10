'use client';

interface BadgeProps {
    label: string;
    variant?: 'category' | 'tag';
}

const variantStyles: Record<string, string> = {
    category: 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
    tag: 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/20',
};

export default function Badge({ label, variant = 'tag' }: BadgeProps) {
    return (
        <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]}`}
        >
            {label}
        </span>
    );
}
