import React, { useState } from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { EditableText } from './EditableText';
import { GlassModal } from '../common/GlassModal';
import { PersonalInfoForm } from '../editor/forms/PersonalInfoForm';
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ResumeCanvas: React.FC = () => {
    const { personalInfo, sections, theme, addSectionItem, updateSectionItem, removeSectionItem } = useResumeStore();
    const [isPersonalModalOpen, setIsPersonalModalOpen] = useState(false);

    const renderSection = (sectionId: string, type: string) => {
        const section = sections.find(s => s.id === sectionId);
        if (!section || !section.isVisible) return null;

        return (
            <motion.div
                key={sectionId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8 group/section"
            >
                <h3 className="text-lg font-bold uppercase tracking-wider mb-4 border-b-2 pb-1 flex items-center justify-between" style={{ color: theme.color, borderColor: theme.color + '40' }}>
                    {section.title}
                    <button
                        onClick={() => addSectionItem(sectionId, {})}
                        className="opacity-0 group-hover/section:opacity-100 text-white p-1 rounded-full transition-opacity"
                        style={{ backgroundColor: theme.color }}
                        title="Add Item"
                    >
                        <Plus size={14} />
                    </button>
                </h3>

                <div className={type === 'skills' ? "flex flex-wrap gap-2" : "flex flex-col gap-4"}>
                    <AnimatePresence>
                        {section.items.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className={`relative group hover:bg-slate-50 transition-colors ${type === 'skills' ? 'px-2 py-1 rounded' : 'p-2 rounded -mx-2'}`}
                            >
                                <div className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 z-10">
                                    <button onClick={() => removeSectionItem(sectionId, item.id)} className="text-red-400 p-1 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                                </div>

                                {type === 'experience' || type === 'education' ? (
                                    <div>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <EditableText
                                                value={item.company || item.school || ''}
                                                onChange={(val) => updateSectionItem(sectionId, item.id, type === 'experience' ? 'company' : 'school', val)}
                                                className="font-bold text-gray-800 text-base"
                                                placeholder={type === 'experience' ? 'Company Name' : 'School Name'}
                                            />
                                            <div className="flex gap-1 text-sm font-medium whitespace-nowrap" style={{ color: theme.color }}>
                                                <EditableText value={item.startDate || ''} onChange={(val) => updateSectionItem(sectionId, item.id, 'startDate', val)} placeholder="Start" />
                                                <span>-</span>
                                                <EditableText value={item.endDate || ''} onChange={(val) => updateSectionItem(sectionId, item.id, 'endDate', val)} placeholder="End" />
                                            </div>
                                        </div>
                                        <div className="flex justify-between items-center mb-2">
                                            <EditableText
                                                value={item.position || item.degree || ''}
                                                onChange={(val) => updateSectionItem(sectionId, item.id, type === 'experience' ? 'position' : 'degree', val)}
                                                className="text-gray-700 font-semibold italic text-sm"
                                                placeholder={type === 'experience' ? 'Job Title' : 'Degree'}
                                            />
                                            <EditableText
                                                value={item.location || ''}
                                                onChange={(val) => updateSectionItem(sectionId, item.id, 'location', val)}
                                                className="text-xs text-gray-400"
                                                placeholder="Location"
                                            />
                                        </div>
                                        <EditableText
                                            value={item.description || ''}
                                            onChange={(val) => updateSectionItem(sectionId, item.id, 'description', val)}
                                            className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap"
                                            multiline
                                            placeholder="Description..."
                                        />
                                    </div>
                                ) : type === 'skills' ? (
                                    <div className="w-full">
                                        <EditableText
                                            value={item.level || ''}
                                            onChange={(val) => updateSectionItem(sectionId, item.id, 'level', val)}
                                            className={`text-sm text-gray-600 ${type === 'skills' ? 'w-auto' : 'w-full'}`}
                                            multiline
                                            placeholder="List skills (comma separated)..."
                                            renderValue={(val) => (
                                                <div className="flex flex-wrap gap-2">
                                                    {val.split(',').filter(s => s.trim()).map((skill, i) => (
                                                        <span key={i} className="text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm" style={{ backgroundColor: theme.color }}>
                                                            {skill.trim()}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        />
                                    </div>
                                ) : type === 'languages' ? (
                                    <div className="flex items-center justify-between">
                                        <EditableText
                                            value={item.name || ''}
                                            onChange={(val) => updateSectionItem(sectionId, item.id, 'name', val)}
                                            className="font-bold text-gray-800 text-sm"
                                            placeholder="Language"
                                        />
                                        <EditableText
                                            value={item.level || ''}
                                            onChange={(val) => updateSectionItem(sectionId, item.id, 'level', val)}
                                            className="text-sm italic"
                                            style={{ color: theme.color }}
                                            placeholder="Proficiency"
                                        />
                                    </div>
                                ) : (
                                    <div>
                                        <EditableText
                                            value={item.name || ''}
                                            onChange={(val) => updateSectionItem(sectionId, item.id, 'name', val)}
                                            className="font-bold text-gray-800 text-sm mb-1"
                                            placeholder="Project/Certificate Name"
                                        />
                                        <EditableText
                                            value={item.description || ''}
                                            onChange={(val) => updateSectionItem(sectionId, item.id, 'description', val)}
                                            className="text-sm text-gray-600"
                                            multiline
                                            placeholder="Description/Link..."
                                        />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </motion.div>
        );
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-[210mm] min-h-[297mm] mx-auto bg-white shadow-2xl rounded-sm overflow-hidden flex flex-col text-slate-800"
            style={{ fontFamily: theme.font }}
        >
            {/* Header */}
            <div className="p-8 flex items-center gap-8 cursor-pointer hover:bg-slate-50 transition-colors group relative" onClick={() => setIsPersonalModalOpen(true)}>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-slate-200 px-2 py-1 rounded text-xs text-slate-600">
                    Click to Edit Header
                </div>
                {personalInfo.photoUrl && (
                    <motion.img
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        src={personalInfo.photoUrl}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white shrink-0"
                    />
                )}
                <div className="flex-1">
                    <h1 className="text-4xl font-bold mb-2 uppercase tracking-wide" style={{ color: theme.color }}>{personalInfo.fullName || 'Your Name'}</h1>
                    <p className="text-xl font-light mb-4" style={{ color: theme.color }}>{personalInfo.title || 'Professional Title'}</p>
                    <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">{personalInfo.summary || 'Professional Profile...'}</p>
                </div>
            </div>

            {/* Contact Bar */}
            <div className="text-white py-3 px-8 flex flex-wrap gap-x-8 gap-y-2 text-xs items-center justify-center font-medium tracking-wide" style={{ backgroundColor: theme.color }}>
                {personalInfo.email && <div className="flex items-center gap-2"><Mail size={12} /> {personalInfo.email}</div>}
                {personalInfo.phone && <div className="flex items-center gap-2"><Phone size={12} /> {personalInfo.phone}</div>}
                {personalInfo.location && <div className="flex items-center gap-2"><MapPin size={12} /> {personalInfo.location}</div>}
                {personalInfo.website && <div className="flex items-center gap-2"><Globe size={12} /> {personalInfo.website.replace(/^https?:\/\//, '')}</div>}
                {personalInfo.socials?.linkedin && <div className="flex items-center gap-2"><Linkedin size={12} /> {personalInfo.socials.linkedin.replace(/^https?:\/\//, '')}</div>}
                {personalInfo.socials?.github && <div className="flex items-center gap-2"><Github size={12} /> {personalInfo.socials.github.replace(/^https?:\/\//, '')}</div>}
            </div>

            {/* Main Content - Two Columns */}
            <div className="flex flex-1 p-8 gap-8">
                {/* Left Column (Main) */}
                <div className="w-[60%] flex flex-col gap-6">
                    {renderSection('experience', 'experience')}
                    {renderSection('projects', 'projects')}
                </div>

                {/* Right Column (Sidebar) */}
                <div className="w-[40%] flex flex-col gap-6">
                    {renderSection('education', 'education')}
                    {renderSection('skills', 'skills')}
                    {renderSection('languages', 'languages')}
                    {renderSection('certificates', 'certificates')}
                </div>
            </div>

            {/* Modals */}
            <GlassModal isOpen={isPersonalModalOpen} onClose={() => setIsPersonalModalOpen(false)} title="Edit Personal Details">
                <PersonalInfoForm />
            </GlassModal>
        </motion.div>
    );
};
