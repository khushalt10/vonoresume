import React from 'react';
import { X } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { motion, AnimatePresence } from 'framer-motion';

interface GlassModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const GlassModal: React.FC<GlassModalProps> = ({ isOpen, onClose, title, children }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="w-full max-w-2xl z-10"
                    >
                        <GlassCard
                            hoverEffect={false}
                            className="w-full max-h-[90vh] overflow-y-auto relative bg-slate-900/80 backdrop-blur-2xl !border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] ring-1 ring-white/10"
                        >
                            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4 stick top-0 bg-transparent z-10">
                                <div>
                                    <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-200 tracking-wide drop-shadow-sm">{title}</h2>
                                    <div className="h-0.5 w-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2 shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="space-y-4">{children}</div>
                        </GlassCard>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
