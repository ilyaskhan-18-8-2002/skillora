
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  BookOpen,
  Users,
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
  Clock3,
  Menu,
  X,
  DollarSign,
} from "lucide-react";

type Course = {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  level: string;
  price: number;
  status: string;
  created_at: string;
  updated_at: string;
};

type Enrollment = {
  id: string;
  course_id: string;
  status: string;
};

export default function InstructorDashboard() {
  const router = useRouter();
  const supabase = createClient();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [fullName, setFullName] = useState("Instructor");
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      setError("");

      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        router.replace("/auth");
        return;
      }

      const user = session.user;

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", user.id)
        .single();

      if (profileError || profile?.role !== "instructor") {
        router.replace("/dashboard/learner");
        return;
      }

      setFullName(profile.full_name || "Instructor");

      const { data: courseData, error: courseError } = await supabase
        .from("courses")
        .select(
          "id, title, description, category, level, price, status, created_at, updated_at"
        )
        .eq("instructor_id", user.id)
        .order("created_at", { ascending: false });

      if (courseError) {
        setError(courseError.message);
        setLoading(false);
        return;
      }

      const loadedCourses = (courseData || []) as Course[];
      setCourses(loadedCourses);

      if (loadedCourses.length > 0) {
        const courseIds = loadedCourses.map((course) => course.id);

        const { data: enrollmentData, error: enrollmentError } =
          await supabase
            .from("enrollments")
            .select("id, course_id, status")
            .in("course_id", courseIds);

        if (enrollmentError) {
          setError(enrollmentError.message);
        } else {
          setEnrollments((enrollmentData || []) as Enrollment[]);
        }
      }

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.replace("/auth");
  }

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalStudents = enrollments.filter(
    (enrollment) => enrollment.status === "active"
  ).length;

  const publishedCourses = courses.filter(
    (course) => course.status === "published"
  ).length;

  const draftCourses = courses.filter(
    (course) => course.status === "draft"
  ).length;

  const stats = [
    {
      title: "Total Courses",
      value: courses.length.toString(),
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Students",
      value: totalStudents.toLocaleString(),
      icon: Users,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Published Courses",
      value: publishedCourses.toString(),
      icon: GraduationCap,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Draft Courses",
      value: draftCourses.toString(),
      icon: DollarSign,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-72 shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center gap-3 border-b border-slate-100 px-7">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <GraduationCap size={25} />
          </div>
          <span className="text-2xl font-black text-slate-900">
            Skillora<span className="text-blue-600">.</span>
          </span>
        </div>

        <div className="shrink-0 border-b border-slate-100 px-6 py-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
              {fullName.slice(0, 2).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate font-bold text-slate-900">{fullName}</p>
              <p className="text-xs text-slate-500">Instructor account</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Main menu
          </p>

          <Link
            href="/dashboard/instructor"
            className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            href="/dashboard/instructor/studio"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            <BookOpen size={19} />
            My Courses
          </Link>

          <Link
            href="/dashboard/instructor"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            <Users size={19} />
            Students
          </Link>

          <Link
            href="/dashboard/instructor"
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
            href="/dashboard/instructor"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            <Settings size={19} />
            Settings
          </Link>
        </nav>

        <div className="shrink-0 border-t border-slate-100 p-5">
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
          >
            <LogOut size={19} />
            Sign out
          </button>
        </div>
      </aside>

      {/* RIGHT SIDE */}
      <div className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden">
        {/* MOBILE HEADER */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 lg:hidden">
          <span className="text-xl font-black text-slate-900">
            Skillora<span className="text-blue-600">.</span>
          </span>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-slate-700"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </header>

        {/* DESKTOP HEADER */}
        <header className="hidden h-20 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-8 lg:flex xl:px-12">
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
                {fullName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{fullName}</p>
                <p className="text-xs text-slate-500">Instructor</p>
              </div>
            </div>
          </div>
        </header>

        {/* ONLY THIS AREA SCROLLS */}
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 xl:px-12">
            {loading ? (
              <div className="flex min-h-96 items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                  <p className="mt-4 text-sm font-semibold text-slate-500">
                    Loading your dashboard...
                  </p>
                </div>
              </div>
            ) : (
              <>
                {error && (
                  <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* WELCOME */}
                <section className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-7 text-white shadow-xl shadow-blue-900/10 md:flex-row md:items-center md:p-9">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
                      <TrendingUp size={15} />
                      Your teaching workspace
                    </span>

                    <h2 className="mt-5 text-3xl font-black md:text-4xl">
                      Welcome back, {fullName}!
                    </h2>

                    <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100">
                      Keep creating valuable learning experiences. Your next
                      great course could change someone's future.
                    </p>
                  </div>

                  <Link
                    href="/dashboard/instructor/studio"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-blue-700 shadow-lg transition hover:bg-blue-50"
                  >
                    <Plus size={19} />
                    Create New Course
                  </Link>
                </section>

                {/* STATISTICS */}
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
                        <p className="mt-2 text-xs text-slate-400">
                          Live data from Supabase
                        </p>
                      </div>
                    );
                  })}
                </section>

                {/* COURSES */}
                <section className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="flex flex-col justify-between gap-5 border-b border-slate-100 p-6 md:flex-row md:items-center">
                    <div>
                      <h2 className="text-xl font-black text-slate-900">
                        Your Courses
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        Courses saved in your Supabase database.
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
                        href="/dashboard/instructor/studio"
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
                          <th className="px-6 py-4">Price</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Last updated</th>
                          <th className="px-6 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {filteredCourses.map((course) => {
                          const studentCount = enrollments.filter(
                            (enrollment) =>
                              enrollment.course_id === course.id &&
                              enrollment.status === "active"
                          ).length;

                          return (
                            <tr
                              key={course.id}
                              className="transition hover:bg-slate-50"
                            >
                              <td className="px-6 py-5">
                                <p className="font-bold text-slate-900">
                                  {course.title}
                                </p>
                                <p className="mt-1 text-xs capitalize text-slate-500">
                                  {course.category || "Uncategorized"} · {course.level}
                                </p>
                              </td>

                              <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                                {studentCount.toLocaleString()}
                              </td>

                              <td className="px-6 py-5 text-sm font-bold text-slate-900">
                                ${Number(course.price || 0).toFixed(2)}
                              </td>

                              <td className="px-6 py-5">
                                <span
                                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                                    course.status === "published"
                                      ? "bg-emerald-50 text-emerald-700"
                                      : course.status === "draft"
                                        ? "bg-amber-50 text-amber-700"
                                        : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  {course.status}
                                </span>
                              </td>

                              <td className="px-6 py-5 text-xs text-slate-500">
                                <span className="flex items-center gap-2">
                                  <Clock3 size={14} />
                                  {new Date(course.updated_at).toLocaleDateString()}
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
                                    href="/dashboard/instructor/studio"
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
                          );
                        })}

                        {filteredCourses.length === 0 && (
                          <tr>
                            <td
                              colSpan={6}
                              className="px-6 py-12 text-center text-sm text-slate-500"
                            >
                              {courses.length === 0
                                ? "You have not created any courses yet. Create your first course to get started."
                                : "No courses match your search."}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex justify-between border-t border-slate-100 px-6 py-4">
                    <p className="text-xs text-slate-500">
                      Showing {filteredCourses.length} of {courses.length} courses
                    </p>

                    <Link
                      href="/dashboard/instructor/studio"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      Manage courses →
                    </Link>
                  </div>
                </section>
              </>
            )}
          </div>
        </main>
      </div>

      {/* MOBILE SIDEBAR OVERLAY */}
      {menuOpen && (
        <button
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
        />
      )}
    </div>
  );
}
