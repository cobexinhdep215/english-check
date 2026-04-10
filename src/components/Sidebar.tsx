'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, LibraryBig, Layers } from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Thi Test', href: '/', icon: <Home className="w-5 h-5" /> },
        { name: 'Ngữ pháp', href: '/grammar', icon: <BookOpen className="w-5 h-5" /> },
        { name: 'Chuyên đề', href: '/topics', icon: <LibraryBig className="w-5 h-5" /> },
        { name: 'Từ vựng', href: '/vocabulary', icon: <Layers className="w-5 h-5" /> },
    ];

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 h-full bg-slate-900 text-slate-300 shadow-2xl z-20 shrink-0">
                <div className="p-6">
                    <h1 className="text-3xl font-black text-white tracking-tight leading-tight">
                        Tiếng Anh<br /><span className="text-blue-500">Giới trẻ</span>
                    </h1>
                </div>
                <nav className="flex-1 px-4 py-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${isActive
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                                        : 'hover:bg-slate-800 hover:text-white'
                                    }`}
                            >
                                {item.icon}
                                <span>{item.name}</span>
                            </Link>
                        )
                    })}
                </nav>
                <div className="p-6 text-xs font-medium text-slate-500 opacity-60">
                    © 2026 EduPortal
                </div>
            </aside>

            {/* Mobile Bottom Bar */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full bg-slate-900 text-slate-400 z-50 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.2)] flex justify-between px-4 pb-4 pt-3">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex flex-col items-center justify-center w-full py-1 gap-1 rounded-xl transition-all ${isActive ? 'text-white' : 'hover:text-slate-200'
                                }`}
                        >
                            <div className={`p-2 rounded-xl transition-colors ${isActive ? 'bg-blue-600 shadow-md shadow-blue-900' : 'bg-transparent'}`}>
                                {item.icon}
                            </div>
                            <span className="text-[10px] font-bold tracking-wide">{item.name}</span>
                        </Link>
                    )
                })}
            </nav>
        </>
    );
}
