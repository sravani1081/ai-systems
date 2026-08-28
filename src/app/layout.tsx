import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '../components/ui/Navbar';
import { Sidebar } from '../components/ui/Sidebar';
import { ToastContainer } from '../components/ui/ToastContainer';
import { CommandPalette } from '../components/ui/CommandPalette';

export const metadata: Metadata = {
  title: 'AIEngine Systems — Production-Grade AI Platform & Control Plane',
  description: 'Unified platform to build, evaluate, deploy, monitor, and manage AI and machine learning systems locally.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-[#090d16] text-slate-100 antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-[1600px] mx-auto w-full">
            {children}
          </main>
        </div>
        <ToastContainer />
        <CommandPalette />
      </body>
    </html>
  );
}
