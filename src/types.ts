export interface SectionItem {
    id: string;
    [key: string]: any;
}

export interface Section {
    id: string;
    title: string;
    type: 'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certificates' | 'languages' | 'custom';
    items: SectionItem[];
    isVisible: boolean;
}

export interface ResumeState {
    personalInfo: {
        fullName: string;
        title: string;
        email: string;
        phone: string;
        website: string;
        location: string;
        photoUrl?: string;
        summary: string;
        socials: {
            linkedin?: string;
            github?: string;
            medium?: string;
        };
    };
    sections: Section[];
    theme: {
        color: string;
        background: string;
        font: string;
    };
}

export const initialSections: Section[] = [
    {
        id: 'experience',
        title: 'Experience',
        type: 'experience',
        items: [],
        isVisible: true,
    },
    {
        id: 'education',
        title: 'Education',
        type: 'education',
        items: [],
        isVisible: true,
    },
    {
        id: 'skills',
        title: 'Skills',
        type: 'skills',
        items: [],
        isVisible: true,
    },
    {
        id: 'projects',
        title: 'Projects',
        type: 'projects',
        items: [],
        isVisible: true,
    },
    {
        id: 'certificates',
        title: 'Certificates',
        type: 'certificates',
        items: [],
        isVisible: true,
    },
    {
        id: 'languages',
        title: 'Languages',
        type: 'languages',
        items: [],
        isVisible: true,
    }
];
