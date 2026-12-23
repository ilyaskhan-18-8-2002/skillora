
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock3,
  Award,
  TrendingUp,
  Search,
  PlayCircle,
  CheckCircle2,
  Bell,
  Settings,
  LayoutDashboard,
  Compass,
  GraduationCap,
  Flame,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

const enrolledCourses = [
  {
    id: "full-stack-web",
    title: "Complete Full-Stack Web Development",
    instructor: "Alex Morgan",
    category: "Development",
    progress: 75,
    completedLessons: 18,
    totalLessons: 24,
    color: "from-blue-600 to-indigo-600",
    nextLesson: "Building REST APIs",
  },
  {
    id: "react-typescript",
    title: "React and TypeScript Masterclass",
    instructor: "Sarah Johnson",
    category: "Development",
    progress: 45,
    completedLessons: 9,
    totalLessons: 20,
    color: "from-violet-600 to-purple-600",
    nextLesson: "React Hooks in Practice",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Fundamentals",
    instructor: "Daniel Lee",
    category: "Design",
    progress: 20,
    completedLessons: 3,
    totalLessons: 15,
    color: "from-pink-500 to-rose-500",
    nextLesson: "Understanding User Research",
  },
];

export default function LearnerDashboard() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredCourses = enrolledCourses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  const overallProgress = Math.round(
    enrolledCourses.reduce((total, course) => total + course.progress, 0) /
      enrolledCourses.length
  );

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <div className="flex min-h-screen">
        {menuOpen && (
          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <GraduationCap size={23} />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Skillora
              </span>
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-slate-400 lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={21} />
            </button>
          </div>

          <div className="px-4 py-6">
            <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Learning
            </p>

            <nav className="space-y-1">
              <Link
                href="/dashboard/learner"
                className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700"
              >
                <LayoutDashboard size={19} />
                Dashboard
              </Link>

              <Link
                href="/catalog"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <Compass size={19} />
                Explore Courses
              </Link>

              <Link
                href="/dashboard/learner"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <BookOpen size={19} />
                My Learning
              </Link>

              <Link
                href="/dashboard/learner"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <Award size={19} />
                Certificates
              </Link>
            </nav>

            <p className="mb-3 mt-9 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Account
            </p>

            <nav className="space-y-1">
              <Link
                href="/dashboard/learner"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <Settings size={19} />
                Settings
              </Link>

              <Link
                href="/auth"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <ArrowRight size={19} />
                Sign Out
              </Link>
            </nav>
          </div>

          <div className="mt-auto p-4">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <Flame size={21} />
              </div>
              <h3 className="font-bold">Keep learning!</h3>
              <p className="mt-1 text-xs leading-5 text-blue-100">
                Consistency is the key to mastering new skills.
              </p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-3/4 rounded-full bg-white" />
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMenuOpen(true)}
                className="text-slate-600 lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={23} />
              </button>
              <div>
                <h2 className="text-lg font-bold">My Learning</h2>
                <p className="hidden text-xs text-slate-400 sm:block">
                  Your personal learning space
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                aria-label="Notifications"
                className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                <Bell size={20} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
              </button>

              <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold">Alex Student</p>
                  <p className="text-xs text-slate-400">Learner</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                  AS
                </div>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#10265b] via-blue-700 to-indigo-600 p-7 text-white sm:p-10">
              <div className="relative z-10 max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  <Flame size={14} />
                  YOUR LEARNING JOURNEY
                </span>

                <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Welcome back, Alex!
                  <br />
                  Keep growing your skills.
                </h1>

                <p className="mt-3 max-w-md text-sm leading-6 text-blue-100">
                  You're making progress. Pick up where you left off and keep
                  moving toward your goals.
                </p>

                <Link
                  href="#my-courses"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                >
                  Continue Learning
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-36 right-28 h-72 w-72 rounded-full border-[35px] border-white/10" />
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: "Enrolled Courses",
                  value: "3",
                  icon: BookOpen,
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  label: "Completed Lessons",
                  value: "30",
                  icon: CheckCircle2,
                  color: "text-emerald-600",
                  bg: "bg-emerald-50",
                },
                {
                  label: "Learning Hours",
                  value: "24.5",
                  icon: Clock3,
                  color: "text-violet-600",
                  bg: "bg-violet-50",
                },
                {
                  label: "Average Progress",
                  value: `${overallProgress}%`,
                  icon: TrendingUp,
                  color: "text-orange-600",
                  bg: "bg-orange-50",
                },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div
                      className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                    >
                      <Icon size={22} />
                    </div>
                    <p className="text-2xl font-extrabold">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </section>

            <section id="my-courses">
              <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-xl font-extrabold">Continue Learning</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Pick up exactly where you left off.
                  </p>
                </div>

                <div className="relative w-full sm:max-w-xs">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search your courses..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                {filteredCourses.map((course) => (
                  <article
                    key={course.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div
                      className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${course.color}`}
                    >
                      <BookOpen size={52} className="text-white/80" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        {course.category}
                      </span>
                      <span className="absolute bottom-4 right-4 rounded-full bg-black/20 px-3 py-1 text-xs font-semibold text-white">
                        {course.progress}% complete
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-bold">{course.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Instructor: {course.instructor}
                      </p>

                      <div className="mt-5">
                        <div className="mb-2 flex justify-between text-xs font-semibold">
                          <span className="text-slate-500">
                            Course progress
                          </span>
                          <span className="text-blue-600">
                            {course.progress}%
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap justify-between gap-3 text-xs text-slate-400">
                        <span>
                          {course.completedLessons} of {course.totalLessons}{" "}
                          lessons completed
                        </span>
                        <span className="font-semibold text-slate-600">
                          {course.totalLessons - course.completedLessons} left
                        </span>
                      </div>

                      <div className="mt-5 flex flex-col gap-3 rounded-xl bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">
                            NEXT LESSON
                          </p>
                          <p className="mt-1 truncate text-sm font-bold text-slate-700">
                            {course.nextLesson}
                          </p>
                        </div>

                        <Link
                          href={`/courses/${course.id}`}
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
                        >
                          <PlayCircle size={15} />
                          Continue
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {filteredCourses.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                  <BookOpen
                    size={35}
                    className="mx-auto mb-3 text-slate-300"
                  />
                  <h3 className="font-bold">No courses found</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Try a different search.
                  </p>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 sm:flex sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-extrabold">
                  Ready to learn something new?
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Explore more courses and discover your next skill.
                </p>
              </div>
              <Link
                href="/catalog"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 sm:mt-0"
              >
                Explore Courses
                <ArrowRight size={17} />
              </Link>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
