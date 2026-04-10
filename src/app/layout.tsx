import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
    title: 'English Learning Portal',
    description: 'Cổng thông tin học Tiếng Anh toàn diện',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body className="bg-slate-50 text-slate-900 overflow-hidden h-screen w-screen m-0 p-0 flex flex-col md:flex-row">
                {/* Mobile Navbar / Desktop Sidebar */}
                <Sidebar />

                {/* Main Content Area */}
                <main className="flex-1 h-full overflow-y-auto relative bg-slate-50 pb-24 md:pb-0">
                    <div className="max-w-[1400px] mx-auto p-4 md:p-8 min-h-full">
                        {/* The white card container that holds individual page contents */}
                        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden min-h-[calc(100vh-2rem)] md:min-h-[calc(100vh-4rem)] flex flex-col w-full h-full relative">
                            {children}
                        </div>
                    </div>
                </main>
            </body>
        </html>
    );
}
