import React, { useState, useEffect, useRef } from 'react';
import { cn } from '../../utils/cn';

interface EditableTextProps {
    value: string;
    onChange: (value: string) => void;
    className?: string;
    style?: React.CSSProperties;
    placeholder?: string;
    multiline?: boolean;
    renderValue?: (value: string) => React.ReactNode;
}

export const EditableText: React.FC<EditableTextProps> = ({
    value,
    onChange,
    className,
    style,
    placeholder = 'Click to edit',
    multiline = false,
    renderValue,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [localValue, setLocalValue] = useState(value);
    const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleBlur = () => {
        setIsEditing(false);
        if (localValue !== value) {
            onChange(localValue);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !multiline) {
            handleBlur();
        }
    };

    if (isEditing) {
        if (multiline) {
            return (
                <textarea
                    ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                    value={localValue}
                    onChange={(e) => setLocalValue(e.target.value)}
                    onBlur={handleBlur}
                    className={cn(
                        'bg-white/10 backdrop-blur-sm border border-blue-400/30 rounded px-1 outline-none w-full resize-none focus:ring-2 focus:ring-blue-500/50',
                        className
                    )}
                    style={style}
                    rows={3}
                />
            );
        }
        return (
            <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                value={localValue}
                onChange={(e) => setLocalValue(e.target.value)}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                className={cn(
                    'bg-white/10 backdrop-blur-sm border border-blue-400/30 rounded px-1 outline-none w-full focus:ring-2 focus:ring-blue-500/50',
                    className
                )}
                style={style}
            />
        );
    }

    return (
        <div
            onClick={() => setIsEditing(true)}
            className={cn(
                'cursor-text hover:bg-black/5 hover:backdrop-blur-sm rounded px-1 -mx-1 transition-colors empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400',
                className
            )}
            style={style}
            data-placeholder={placeholder}
        >
            {(!value && placeholder) ? (
                <span className="text-gray-400 italic opacity-50">{placeholder}</span>
            ) : (
                renderValue ? renderValue(value) : value
            )}
        </div>
    );
};
