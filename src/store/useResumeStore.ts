import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type ResumeState, type Section, initialSections } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface ResumeActions {
    updatePersonalInfo: (field: string, value: string) => void;
    addSectionItem: (sectionId: string, item: any) => void;
    updateSectionItem: (sectionId: string, itemId: string, field: string, value: any) => void;
    removeSectionItem: (sectionId: string, itemId: string) => void;
    reorderSections: (newOrder: Section[]) => void;
    toggleSectionVisibility: (sectionId: string) => void;
    updateTheme: (field: 'color' | 'background' | 'font', value: string) => void;
}

export const useResumeStore = create<ResumeState & ResumeActions>()(
    persist(
        (set) => ({
            personalInfo: {
                fullName: '',
                title: '',
                email: '',
                phone: '',
                website: '',
                summary: '',
                location: '',
                photoUrl: '',
                socials: {},
            },
            sections: initialSections,
            theme: {
                color: '#4f46e5',
                background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                font: 'Open Sans',
            },

            updatePersonalInfo: (field, value) =>
                set((state) => {
                    if (field.startsWith('socials.')) {
                        const socialField = field.split('.')[1];
                        return {
                            personalInfo: {
                                ...state.personalInfo,
                                socials: { ...state.personalInfo.socials, [socialField]: value }
                            }
                        };
                    }
                    return {
                        personalInfo: { ...state.personalInfo, [field]: value },
                    };
                }),

            addSectionItem: (sectionId, item) =>
                set((state) => {
                    const newItem = { ...item, id: uuidv4() };
                    return {
                        sections: state.sections.map((sec) =>
                            sec.id === sectionId
                                ? { ...sec, items: [...sec.items, newItem] }
                                : sec
                        ),
                    };
                }),

            updateSectionItem: (sectionId, itemId, field, value) =>
                set((state) => ({
                    sections: state.sections.map((sec) =>
                        sec.id === sectionId
                            ? {
                                ...sec,
                                items: sec.items.map((item) =>
                                    item.id === itemId ? { ...item, [field]: value } : item
                                ),
                            }
                            : sec
                    ),
                })),

            removeSectionItem: (sectionId, itemId) =>
                set((state) => ({
                    sections: state.sections.map((sec) =>
                        sec.id === sectionId
                            ? { ...sec, items: sec.items.filter((item) => item.id !== itemId) }
                            : sec
                    ),
                })),

            reorderSections: (newOrder) => set({ sections: newOrder }),

            toggleSectionVisibility: (sectionId) =>
                set((state) => ({
                    sections: state.sections.map((sec) =>
                        sec.id === sectionId ? { ...sec, isVisible: !sec.isVisible } : sec
                    ),
                })),

            updateTheme: (field, value) =>
                set((state) => ({
                    theme: { ...state.theme, [field]: value },
                })),
        }),
        {
            name: 'resumake-storage',
            version: 2,
            migrate: (persistedState: any, version: number) => {
                let state = persistedState;

                if (version === 0) {
                    state = {
                        ...state,
                        personalInfo: {
                            ...state.personalInfo,
                            socials: state.personalInfo.socials || {},
                            title: state.personalInfo.title || '',
                            photoUrl: state.personalInfo.photoUrl || '',
                        },
                    };
                }

                if (version <= 1) {
                    // Migration for adding newly added sections (Certifications, Languages)
                    const currentSections = state.sections || [];
                    const newSections = initialSections.filter(
                        (initSec) => !currentSections.some((currSec: any) => currSec.id === initSec.id)
                    );

                    state = {
                        ...state,
                        sections: [...currentSections, ...newSections],
                    };
                }

                return state;
            },
        }
    )
);
