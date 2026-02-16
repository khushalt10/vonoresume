import React from 'react';
import { Header } from './Header';

interface AppLayoutProps {
    children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen w-full relative overflow-hidden flex flex-col bg-slate-900">
            {/* Background decorations */}
            <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px] pointer-events-none" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px] pointer-events-none" />

            <main className="relative z-10 w-full flex-1 p-4 flex flex-col h-screen overflow-hidden">
                <Header />
                <div className="flex-1 overflow-y-auto custom-scrollbar flex justify-center py-8">
                    {children}
                </div>
            </main>
        </div>
    );
};
