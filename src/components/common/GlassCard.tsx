import React from 'react';
import { cn } from '../../utils/cn';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, hoverEffect = true, ...props }) => {
    return (
        <div
            className={cn(
                'bg-glass-bg border border-glass-border backdrop-blur-glass rounded-xl p-6 shadow-lg text-glass-text transition-all duration-300',
                hoverEffect && 'hover:bg-[rgba(255,255,255,0.15)] hover:shadow-xl hover:border-glass-border/80',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
