import React from 'react';
import { cn } from '../../utils/cn';

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const GlassInput: React.FC<GlassInputProps> = ({ className, label, id, ...props }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={cn(
                    'w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:border-slate-600',
                    className
                )}
                {...props}
            />
        </div>
    );
};

export const GlassTextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }> = ({ className, label, id, ...props }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">
                    {label}
                </label>
            )}
            <textarea
                id={id}
                className={cn(
                    'w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all custom-scrollbar resize-y min-h-[100px] hover:border-slate-600',
                    className
                )}
                {...props}
            />
        </div>
    );
};
