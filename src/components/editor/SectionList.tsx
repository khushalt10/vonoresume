import React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useResumeStore } from '../../store/useResumeStore';
import { type Section } from '../../types';
import { GripVertical, Eye, EyeOff, Edit3 } from 'lucide-react';

interface SortableSectionProps {
    section: Section;
    onEdit: (sectionId: string) => void;
}

const SortableSectionItem: React.FC<SortableSectionProps> = ({ section, onEdit }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: section.id });

    const { toggleSectionVisibility } = useResumeStore();

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="bg-glass-bg border border-glass-border p-3 rounded-lg mb-2 flex items-center justify-between group hover:bg-white/5 transition-colors"
        >
            <div className="flex items-center gap-3">
                <button
                    {...attributes}
                    {...listeners}
                    className="text-glass-text/50 hover:text-glass-text/90 cursor-grab active:cursor-grabbing"
                >
                    <GripVertical size={18} />
                </button>
                <span className="font-medium">{section.title}</span>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => onEdit(section.id)}
                    className="p-1.5 hover:bg-white/10 rounded-md text-glass-text/70 hover:text-glass-text"
                    title="Edit Section"
                >
                    <Edit3 size={16} />
                </button>
                <button
                    onClick={() => toggleSectionVisibility(section.id)}
                    className="p-1.5 hover:bg-white/10 rounded-md text-glass-text/70 hover:text-glass-text"
                    title={section.isVisible ? "Hide Section" : "Show Section"}
                >
                    {section.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
            </div>
        </div>
    );
};

interface SectionListProps {
    onEditSection: (sectionId: string) => void;
}

export const SectionList: React.FC<SectionListProps> = ({ onEditSection }) => {
    const { sections, reorderSections } = useResumeStore();

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (active.id !== over?.id) {
            const oldIndex = sections.findIndex((s) => s.id === active.id);
            const newIndex = sections.findIndex((s) => s.id === over?.id);
            reorderSections(arrayMove(sections, oldIndex, newIndex));
        }
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={sections.map(s => s.id)}
                strategy={verticalListSortingStrategy}
            >
                <div className="mt-4">
                    {sections.map((section) => (
                        <SortableSectionItem
                            key={section.id}
                            section={section}
                            onEdit={onEditSection}
                        />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
};
