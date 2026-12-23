
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  DollarSign,
  Plus,
  Search,
  Bell,
  Settings,
  LogOut,
  GraduationCap,
  TrendingUp,
  MoreHorizontal,
  Eye,
  Edit3,
  ArrowUpRight,
  Clock3,
  Menu,
  X,
} from "lucide-react";

const demoCourses = [
  {
    id: "full-stack-web",
    title: "Complete Full-Stack Web Development",
    category: "Development",
    students: 1248,
    revenue: 12480,
    status: "Published",
    updated: "2 hours ago",
  },
  {
    id: "react-typescript",
    title: "React and TypeScript Masterclass",
    category: "Development",
    students: 856,
    revenue: 8560,
    status: "Published",
    updated: "Yesterday",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Masterclass",
    category: "Design",
    students: 0,
    revenue: 0,
    status: "Draft",
    updated: "3 days ago",
  },
];

export default function InstructorDashboard() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredCourses = demoCourses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    {
      title: "Total Courses",
      value: "12",
      change: "+2 this month",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Students",
      value: "2,104",
      change: "+18.5% this month",
      icon: Users,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Revenue",
      value: "$21,040",
      change: "+12.8% this month",
      icon: DollarSign,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Published Courses",
      value: "8",
      change: "4 drafts remaining",
      icon: GraduationCap,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile header */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap className="text-blue-600" size={27} />
          <span className="text-xl font-black text-slate-900">
            Skillora<span className="text-blue-600">.</span>
          </span>
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-slate-700"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-7">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <GraduationCap size={25} />
            </div>
            <span className="text-2xl font-black text-slate-900">
              Skillora<span className="text-blue-600">.</span>
            </span>
          </div>

          <div className="border-b border-slate-100 px-6 py-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Workspace
            </p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                JD
              </div>
              <div>
                <p className="font-bold text-slate-900">John Doe</p>
                <p className="text-xs text-slate-500">Instructor account</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-2 px-4 py-6">
            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Main menu
            </p>

            <Link
              href="/instructor"
              className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </Link>

            <Link
              href="/instructor/courses"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <BookOpen size={19} />
              My Courses
            </Link>

            <Link
              href="/instructor/students"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <Users size={19} />
              Students
            </Link>

            <Link
              href="/instructor/analytics"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <TrendingUp size={19} />
              Analytics
            </Link>

            <div className="!my-7 border-t border-slate-100" />

            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Account
            </p>

            <Link
              href="/instructor/settings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <Settings size={19} />
              Settings
            </Link>
          </nav>

          <div className="border-t border-slate-100 p-5">
            <Link
              href="/auth"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
            >
              <LogOut size={19} />
              Sign out
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">
          <header className="hidden h-20 items-center justify-between border-b border-slate-200 bg-white px-8 lg:flex xl:px-12">
            <div>
              <h1 className="text-xl font-black text-slate-900">
                Instructor Dashboard
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Manage your teaching activities.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <button
                aria-label="Notifications"
                className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"
              >
                <Bell size={21} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>

              <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                  JD
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">John Doe</p>
                  <p className="text-xs text-slate-500">Instructor</p>
                </div>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 xl:px-12">
            {/* Welcome */}
            <section className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-7 text-white shadow-xl shadow-blue-900/10 md:flex-row md:items-center md:p-9">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
                  <TrendingUp size={15} />
                  Your teaching workspace
                </span>

                <h2 className="mt-5 text-3xl font-black md:text-4xl">
                  Welcome back, John!
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100">
                  Keep creating valuable learning experiences. Your next
                  great course could change someone's future.
                </p>
              </div>

              <Link
                href="/instructor/studio"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-blue-700 shadow-lg transition hover:bg-blue-50"
              >
                <Plus size={19} />
                Create New Course
              </Link>
            </section>

            {/* Statistics */}
            <section className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-500">
                        {stat.title}
                      </span>
                      <div className={`rounded-xl p-3 ${stat.color}`}>
                        <Icon size={21} />
                      </div>
                    </div>

                    <p className="mt-5 text-3xl font-black text-slate-900">
                      {stat.value}
                    </p>

                    <p className="mt-2 text-xs font-semibold text-emerald-600">
                      {stat.change}
                    </p>
                  </div>
                );
              })}
            </section>

            {/* Course management */}
            <section className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-col justify-between gap-5 border-b border-slate-100 p-6 md:flex-row md:items-center">
                <div>
                  <h2 className="text-xl font-black text-slate-900">
                    Your Courses
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Manage and monitor your learning content.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative">
                    <Search
                      size={18}
                      className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search courses..."
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
                    />
                  </div>

                  <Link
                    href="/instructor/studio"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white hover:bg-blue-700"
                  >
                    <Plus size={17} />
                    Add Course
                  </Link>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                  <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Course</th>
                      <th className="px-6 py-4">Students</th>
                      <th className="px-6 py-4">Revenue</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Last updated</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredCourses.map((course) => (
                      <tr
                        key={course.id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-6 py-5">
                          <div>
                            <p className="font-bold text-slate-900">
                              {course.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {course.category}
                            </p>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                          {course.students.toLocaleString()}
                        </td>

                        <td className="px-6 py-5 text-sm font-bold text-slate-900">
                          ${course.revenue.toLocaleString()}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                              course.status === "Published"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {course.status}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-xs text-slate-500">
                          <span className="flex items-center gap-2">
                            <Clock3 size={14} />
                            {course.updated}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/courses/${course.id}`}
                              title="Preview course"
                              className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                            >
                              <Eye size={17} />
                            </Link>

                            <Link
                              href="/instructor/studio"
                              title="Edit course"
                              className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                            >
                              <Edit3 size={17} />
                            </Link>

                            <button
                              title="More options"
                              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                              <MoreHorizontal size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredCourses.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-12 text-center text-sm text-slate-500"
                        >
                          No courses match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between border-t border-slate-100 px-6 py-4">
                <p className="text-xs text-slate-500">
                  Showing {filteredCourses.length} of {demoCourses.length} courses
                </p>

                <Link
                  href="/instructor/courses"
                  className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  View all courses <ArrowUpRight size={15} />
                </Link>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
