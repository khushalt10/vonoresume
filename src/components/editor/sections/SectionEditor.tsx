import React, { useState } from 'react';
import { useResumeStore } from '../../../store/useResumeStore';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { GlassInput, GlassTextArea } from '../../common/GlassInput';
import { sectionFields } from '../../../utils/sectionFields';

interface SectionEditorProps {
    sectionId: string;
}

export const SectionEditor: React.FC<SectionEditorProps> = ({ sectionId }) => {
    const { sections, addSectionItem, removeSectionItem, updateSectionItem } = useResumeStore();
    const section = sections.find((s) => s.id === sectionId);
    const fields = sectionFields[sectionId] || [];

    const [expandedItems, setExpandedItems] = useState<string[]>([]);

    if (!section) return null;

    const toggleExpand = (itemId: string) => {
        setExpandedItems((prev) =>
            prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
        );
    };

    const handleAdd = () => {
        addSectionItem(sectionId, {});
    };

    return (
        <div className="flex flex-col gap-4 animate-fade-in">
            <div className="flex justify-end">
                <button
                    onClick={handleAdd}
                    className="flex items-center gap-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 px-3 py-1.5 rounded-lg transition-colors text-sm border border-purple-500/30"
                >
                    <Plus size={16} /> Add Item
                </button>
            </div>

            {section.items.length === 0 && (
                <div className="text-center py-8 text-glass-text/50 border border-dashed border-glass-border rounded-lg">
                    No items yet. Click "Add Item" to start.
                </div>
            )}

            <div className="flex flex-col gap-3">
                {section.items.map((item) => {
                    const isExpanded = expandedItems.includes(item.id);
                    const title = item[fields[0]?.name] || 'New Item';
                    const subtitle = fields[1] ? (item[fields[1].name] || '') : '';

                    return (
                        <div
                            key={item.id}
                            className="bg-glass-bg border border-glass-border rounded-lg overflow-hidden transition-all"
                        >
                            <div
                                className="flex items-center justify-between p-3 cursor-pointer hover:bg-white/5 active:bg-white/10"
                                onClick={() => toggleExpand(item.id)}
                            >
                                <div className="flex flex-col">
                                    <span className="font-medium text-glass-text">{title}</span>
                                    {subtitle && <span className="text-xs text-glass-text/60">{subtitle}</span>}
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeSectionItem(sectionId, item.id);
                                        }}
                                        className="p-1.5 hover:bg-red-500/20 text-glass-text/60 hover:text-red-300 rounded-md transition-colors"
                                        title="Delete Item"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                    {isExpanded ? <ChevronUp size={16} className="text-glass-text/60" /> : <ChevronDown size={16} className="text-glass-text/60" />}
                                </div>
                            </div>

                            {isExpanded && (
                                <div className="p-4 border-t border-glass-border/50 bg-black/10 flex flex-col gap-4 animate-fade-in">
                                    {fields.map((field) => (
                                        field.type === 'textarea' ? (
                                            <GlassTextArea
                                                key={field.name}
                                                label={field.label}
                                                value={item[field.name] || ''}
                                                onChange={(e) => updateSectionItem(sectionId, item.id, field.name, e.target.value)}
                                                placeholder={field.placeholder}
                                                rows={4}
                                            />
                                        ) : (
                                            <GlassInput
                                                key={field.name}
                                                label={field.label}
                                                value={item[field.name] || ''}
                                                onChange={(e) => updateSectionItem(sectionId, item.id, field.name, e.target.value)}
                                                placeholder={field.placeholder}
                                            />
                                        )
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
