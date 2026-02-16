import React from 'react';
import { useResumeStore } from '../../../store/useResumeStore';
import { GlassInput, GlassTextArea } from '../../common/GlassInput';

export const PersonalInfoForm: React.FC = () => {
    const { personalInfo, updatePersonalInfo } = useResumeStore();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        updatePersonalInfo(name, value);
    };

    return (
        <div className="flex flex-col gap-4 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GlassInput
                    label="Full Name"
                    name="fullName"
                    value={personalInfo.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                />
                <GlassInput
                    label="Job Title"
                    name="title"
                    value={personalInfo.title}
                    onChange={handleChange}
                    placeholder="Full Stack Developer"
                />
            </div>

            <GlassInput
                label="Profile Photo URL"
                name="photoUrl"
                value={personalInfo.photoUrl || ''}
                onChange={handleChange}
                placeholder="https://example.com/photo.jpg"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GlassInput
                    label="Email"
                    name="email"
                    type="email"
                    value={personalInfo.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                />
                <GlassInput
                    label="Phone"
                    name="phone"
                    type="tel"
                    value={personalInfo.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GlassInput
                    label="Website"
                    name="website"
                    value={personalInfo.website}
                    onChange={handleChange}
                    placeholder="https://johndoe.com"
                />
                <GlassInput
                    label="Location"
                    name="location"
                    value={personalInfo.location}
                    onChange={handleChange}
                    placeholder="New York, NY"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <GlassInput
                    label="LinkedIn"
                    name="socials.linkedin"
                    value={personalInfo.socials?.linkedin || ''}
                    onChange={handleChange}
                    placeholder="linkedin.com/in/..."
                />
                <GlassInput
                    label="GitHub"
                    name="socials.github"
                    value={personalInfo.socials?.github || ''}
                    onChange={handleChange}
                    placeholder="github.com/..."
                />
                <GlassInput
                    label="Medium/Blog"
                    name="socials.medium"
                    value={personalInfo.socials?.medium || ''}
                    onChange={handleChange}
                    placeholder="medium.com/..."
                />
            </div>

            <GlassTextArea
                label="Professional Summary"
                name="summary"
                value={personalInfo.summary}
                onChange={handleChange}
                placeholder="Brief summary of your professional background..."
                rows={4}
            />
        </div>
    );
};
