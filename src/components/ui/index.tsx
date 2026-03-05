import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <div className={cn("rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden", className)}>
            {children}
        </div>
    );
}

export function Button({
    className,
    variant = 'primary',
    children,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' }) {
    const variants = {
        primary: "bg-slate-900 text-white hover:bg-slate-800",
        secondary: "bg-white border border-slate-200 text-slate-900 hover:bg-slate-50",
        ghost: "bg-transparent text-slate-600 hover:bg-slate-100"
    };

    return (
        <button
            className={cn(
                "px-4 py-2 rounded-xl font-medium transition-all active:scale-95 disabled:opacity-50",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
