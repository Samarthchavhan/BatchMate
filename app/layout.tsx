import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpenCheck, CalendarCheck2, IndianRupee, Users } from 'lucide-react';
import './globals.css';

export const metadata: Metadata = {
  title: 'BatchMate — Coaching Attendance & Fee Tracker',
  description: '1-click attendance, fee tracking & instant WhatsApp parent alerts for coaching classes.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 pb-20 sm:pb-8">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-indigo-600 text-lg">
              <BookOpenCheck className="h-6 w-6" />
              <span>BatchMate</span>
            </Link>
            <nav className="hidden sm:flex items-center gap-2 text-sm font-medium">
              <Link href="/attendance" className="rounded-lg px-3 py-1.5 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600">
                Attendance
              </Link>
              <Link href="/fees" className="rounded-lg px-3 py-1.5 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600">
                Fees
              </Link>
              <Link href="/students" className="rounded-lg px-3 py-1.5 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600">
                Students & Batches
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>

        <nav className="fixed bottom-0 inset-x-0 z-30 flex sm:hidden border-t border-slate-200 bg-white">
          <Link href="/attendance" className="flex flex-1 flex-col items-center justify-center py-2.5 text-xs font-medium text-slate-700 hover:text-indigo-600">
            <CalendarCheck2 className="h-5 w-5 mb-0.5" />
            Attendance
          </Link>
          <Link href="/fees" className="flex flex-1 flex-col items-center justify-center py-2.5 text-xs font-medium text-slate-700 hover:text-indigo-600">
            <IndianRupee className="h-5 w-5 mb-0.5" />
            Fees
          </Link>
          <Link href="/students" className="flex flex-1 flex-col items-center justify-center py-2.5 text-xs font-medium text-slate-700 hover:text-indigo-600">
            <Users className="h-5 w-5 mb-0.5" />
            Students
          </Link>
        </nav>
      </body>
    </html>
  );
}
