import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Check, Plus } from 'lucide-react';

const COLORS = [
    { name: 'Indigo', value: '#4f46e5', bg: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)' },
    { name: 'Emerald', value: '#10b981', bg: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)' },
    { name: 'Rose', value: '#f43f5e', bg: 'linear-gradient(135deg, #f43f5e 0%, #f97316 100%)' },
    { name: 'Amber', value: '#f59e0b', bg: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)' },
    { name: 'Violet', value: '#8b5cf6', bg: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' },
    { name: 'Slate', value: '#475569', bg: 'linear-gradient(135deg, #475569 0%, #1e293b 100%)' },
];

const FONTS = [
    { name: 'Open Sans', value: 'Open Sans', family: '"Open Sans", sans-serif' },
    { name: 'Roboto', value: 'Roboto', family: '"Roboto", sans-serif' },
    { name: 'Lato', value: 'Lato', family: '"Lato", sans-serif' },
    { name: 'Montserrat', value: 'Montserrat', family: '"Montserrat", sans-serif' },
    { name: 'Merriweather', value: 'Merriweather', family: '"Merriweather", serif' },
];

const darkenColor = (hex: string, percent: number) => {
    let num = parseInt(hex.replace('#', ''), 16);
    let amt = Math.round(2.55 * percent);
    let R = (num >> 16) - amt;
    let B = ((num >> 8) & 0x00FF) - amt;
    let G = (num & 0x0000FF) - amt;
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + (B < 255 ? B < 1 ? 0 : B : 255) * 0x100 + (G < 255 ? G < 1 ? 0 : G : 255)).toString(16).slice(1);
};

export const ThemeSelector: React.FC = () => {
    const { theme, updateTheme } = useResumeStore();

    const handleCustomColor = (e: React.ChangeEvent<HTMLInputElement>) => {
        const color = e.target.value;
        const darkerColor = darkenColor(color, 20); // Darken by 20%
        updateTheme('color', color);
        updateTheme('background', `linear-gradient(135deg, ${color} 0%, ${darkerColor} 100%)`);
    };

    return (
        <div className="space-y-6">
            {/* Color Selector */}
            <div>
                <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Accent Color</h3>
                <div className="flex flex-wrap gap-3">
                    {COLORS.map((color) => (
                        <button
                            key={color.name}
                            onClick={() => {
                                updateTheme('color', color.value);
                                updateTheme('background', color.bg);
                            }}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${theme.color === color.value ? 'ring-2 ring-offset-2 ring-slate-400' : ''
                                }`}
                            style={{ background: color.bg }}
                            title={color.name}
                        >
                            {theme.color === color.value && <Check size={16} className="text-white drop-shadow-md" />}
                        </button>
                    ))}

                    {/* Custom Color Input */}
                    <label className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 bg-slate-700 cursor-pointer ring-2 ring-transparent hover:ring-slate-400 relative overflow-hidden ${!COLORS.some(c => c.value === theme.color) ? 'ring-2 ring-offset-2 ring-slate-400' : ''}`}>
                        <input
                            type="color"
                            className="opacity-0 absolute inset-0 w-full h-full cursor-pointer border-none p-0"
                            onChange={handleCustomColor}
                            value={theme.color}
                        />
                        <div className="pointer-events-none">
                            {!COLORS.some(c => c.value === theme.color) ? (
                                <div className="w-full h-full absolute inset-0 flex items-center justify-center" style={{ background: theme.color }}>
                                    <Check size={16} className="text-white drop-shadow-md" />
                                </div>
                            ) : (
                                <Plus size={16} className="text-slate-300" />
                            )}
                        </div>
                    </label>
                </div>
            </div>

            {/* Font Selector */}
            <div>
                <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Typography</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FONTS.map((font) => (
                        <button
                            key={font.name}
                            onClick={() => updateTheme('font', font.value)}
                            className={`px-4 py-3 rounded-lg border text-left transition-all ${theme.font === font.value
                                ? 'border-blue-500 bg-blue-500/20 text-blue-200 ring-1 ring-blue-500'
                                : 'border-white/10 hover:border-white/30 hover:bg-white/5 text-slate-300'
                                }`}
                            style={{ fontFamily: font.family }}
                        >
                            <div className="font-semibold">{font.name}</div>
                            <div className="text-xs opacity-75">Ag The quick brown fox</div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
