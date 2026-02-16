import React, { useEffect, useState, useMemo } from 'react';
import { GlassCard } from '../common/GlassCard';
import { PDFViewer } from '@react-pdf/renderer';
import { useResumeStore } from '../../store/useResumeStore';
import { ResumePDF } from './ResumePDF';
import { useDebounce } from '../../hooks/useDebounce';
import { Loader2 } from 'lucide-react';

export const PDFPreview: React.FC = () => {
    const resumeState = useResumeStore();
    const debouncedResumeState = useDebounce(resumeState, 1000); // 1 second delay
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        if (resumeState !== debouncedResumeState) {
            setIsUpdating(true);
        } else {
            setIsUpdating(false);
        }
    }, [resumeState, debouncedResumeState]);

    const document = useMemo(() => (
        <ResumePDF data={debouncedResumeState} />
    ), [debouncedResumeState]);

    return (
        <GlassCard className="h-full flex flex-col w-full md:w-1/2 lg:w-7/12 relative overflow-hidden p-0 animate-fade-in group">
            <div className="absolute top-4 right-4 z-20 flex gap-2">
                {isUpdating && (
                    <div className="bg-black/50 backdrop-blur-md text-white/90 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 animate-pulse">
                        <Loader2 size={12} className="animate-spin" />
                        Updating...
                    </div>
                )}
            </div>

            <div className="h-full w-full bg-white/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-inner relative">
                <PDFViewer key="pdf-viewer" width="100%" height="100%" className="border-none" showToolbar={true}>
                    {document}
                </PDFViewer>
            </div>
        </GlassCard>
    );
};
