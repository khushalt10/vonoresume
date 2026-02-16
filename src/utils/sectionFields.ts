export const sectionFields: Record<string, { name: string; label: string; type: 'text' | 'textarea' | 'date'; placeholder?: string }[]> = {
    experience: [
        { name: 'company', label: 'Company Name', type: 'text', placeholder: 'Google' },
        { name: 'position', label: 'Job Title', type: 'text', placeholder: 'Senior Software Engineer' },
        { name: 'startDate', label: 'Start Date', type: 'text', placeholder: 'Jan 2020' },
        { name: 'endDate', label: 'End Date', type: 'text', placeholder: 'Present' },
        { name: 'location', label: 'Location', type: 'text', placeholder: 'Mountain View, CA' },
        { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe your responsibilities and achievements...' },
    ],
    education: [
        { name: 'school', label: 'School / University', type: 'text', placeholder: 'Stanford University' },
        { name: 'degree', label: 'Degree', type: 'text', placeholder: 'Bachelor of Science in Computer Science' },
        { name: 'startDate', label: 'Start Date', type: 'text', placeholder: 'Sep 2016' },
        { name: 'endDate', label: 'End Date', type: 'text', placeholder: 'Jun 2020' },
        { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Relevant coursework, honors, etc.' },
    ],
    skills: [
        { name: 'name', label: 'Skill Category/Name', type: 'text', placeholder: 'Programming Languages' },
        { name: 'level', label: 'Skills List', type: 'textarea', placeholder: 'Python, TypeScript, React, Node.js' },
    ],
    projects: [
        { name: 'name', label: 'Project Name', type: 'text', placeholder: 'VoNoResume' },
        { name: 'link', label: 'Project Link', type: 'text', placeholder: 'https://github.com/username/vonoresume' },
        { name: 'description', label: 'Description', type: 'textarea', placeholder: 'A glassmorphism resume builder...' },
    ],
};
