import React, { useState } from 'react';
import { FileText, Github, Download, Loader2, Palette } from 'lucide-react';
import { useResumeStore } from '../../store/useResumeStore';
import { pdf } from '@react-pdf/renderer';
import { ResumePDF } from '../preview/ResumePDF';
import { motion } from 'framer-motion';
import { GlassModal } from '../common/GlassModal';
import { ThemeSelector } from '../editor/ThemeSelector';

export const Header: React.FC = () => {
    const { personalInfo } = useResumeStore();
    const [isExporting, setIsExporting] = useState(false);
    const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

    const handleExport = async () => {
        try {
            setIsExporting(true);
            const state = useResumeStore.getState(); // Get fresh state
            const blob = await pdf(<ResumePDF data={state} />).toBlob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${personalInfo.fullName || 'Resume'}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Export failed:', error);
            alert('Failed to export PDF. Please try again.');
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between py-4 mb-4 animate-fade-in relative z-50"
        >
            <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
                    <FileText className="text-white" size={24} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                        VoNoResume
                    </h1>
                    <p className="text-xs text-slate-400 font-medium tracking-wide">AI-Powered Resume Builder</p>
                </div>

            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={() => setIsThemeModalOpen(true)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
                    title="Customize Theme"
                >
                    <Palette size={20} />
                </button>

                <a
                    href="https://github.com/khushal10/resumake"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
                    title="View on GitHub"
                >
                    <Github size={20} />
                </a>

                <button
                    onClick={handleExport}
                    disabled={isExporting}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-lg hover:shadow-blue-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isExporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                    {isExporting ? 'Exporting...' : 'Export PDF'}
                </button>
            </div>

            <GlassModal
                isOpen={isThemeModalOpen}
                onClose={() => setIsThemeModalOpen(false)}
                title="Customize Appearance"
            >
                <ThemeSelector />
            </GlassModal>
        </motion.header>
    );
};
