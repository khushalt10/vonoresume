import React, { useState } from 'react';
import { GlassCard } from '../common/GlassCard';
import { SectionList } from './SectionList';
import { ChevronLeft } from 'lucide-react';
import { PersonalInfoForm } from './forms/PersonalInfoForm';
import { SectionEditor } from './sections/SectionEditor';

export const EditorPanel: React.FC = () => {
    const [activeSection, setActiveSection] = useState<string | null>(null);

    const renderContent = () => {
        if (!activeSection) {
            return (
                <div className="animate-fade-in">
                    <h3 className="text-lg font-semibold mb-2">Sections</h3>
                    <p className="text-sm text-glass-text/60 mb-4">
                        Reorder sections by dragging. Click edit to customize content.
                    </p>
                    <SectionList onEditSection={setActiveSection} />

                    <div className="mt-8">
                        <h3 className="text-lg font-semibold mb-2">Personal Info</h3>
                        <button
                            onClick={() => setActiveSection('personal')}
                            className="w-full text-left bg-glass-bg border border-glass-border p-3 rounded-lg hover:bg-white/5 transition-colors"
                        >
                            Edit Personal Details
                        </button>
                    </div>
                </div>
            );
        }

        return (
            <div className="flex flex-col h-full animate-fade-in">
                <button
                    onClick={() => setActiveSection(null)}
                    className="flex items-center gap-2 text-sm text-glass-text/70 mb-4 hover:text-glass-text transition-colors w-fit"
                >
                    <ChevronLeft size={16} /> Back to Sections
                </button>

                <h2 className="text-xl font-bold mb-4 capitalize">
                    {activeSection === 'personal' ? 'Personal Information' : activeSection}
                </h2>

                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    {activeSection === 'personal' ? (
                        <PersonalInfoForm />
                    ) : (
                        <SectionEditor sectionId={activeSection} />
                    )}
                </div>
            </div>
        );
    };

    return (
        <GlassCard className="h-full flex flex-col gap-4 overflow-hidden w-full md:w-1/2 lg:w-5/12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex-1 overflow-hidden flex flex-col">
                {renderContent()}
            </div>
        </GlassCard>
    );
};
