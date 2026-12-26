
"use client";

import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
      {/* Fixed Navbar */}
      <div className="z-50 shrink-0">
        <Navbar />
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Shared Sidebar */}
        <aside className="hidden w-64 shrink-0 overflow-y-auto border-r border-slate-200 bg-white md:block">
          <div className="space-y-2 p-5">
            <p className="mb-4 px-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              Main Menu
            </p>

            <Link href="/" className="block rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600">
              Home
            </Link>

            <Link href="/catalog" className="block rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600">
              Explore Courses
            </Link>

            <Link href="/dashboard/instructor" className="block rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600">
              Instructor Dashboard
            </Link>

            <Link href="/dashboard/instructor/studio" className="block rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600">
              Course Studio
            </Link>

            <Link href="/dashboard/learner" className="block rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600">
              My Learning
            </Link>
          </div>
        </aside>

        {/* Only this area scrolls */}
        <main className="min-w-0 flex-1 overflow-y-auto">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
