
"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  BookOpen,
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Clock3,
  Users,
  X,
  GraduationCap,
  FileText,
  MoreVertical,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Course = {
  id: string;
  title: string;
  category: string;
  level: string;
  description: string;
  price: number;
  status: "Published" | "Draft" | "Archived";
  students: number;
  updated: string;
};

export default function CourseStudioPage() {
  const router = useRouter();
  const supabase = createClient();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Development");
  const [level, setLevel] = useState("Beginner");
  const [price, setPrice] = useState("29");
  const [description, setDescription] = useState("");

  const loadCourses = useCallback(async () => {
    setLoading(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.push("/auth");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError || profile?.role !== "instructor") {
        router.push("/dashboard/learner");
        return;
      }

      const { data, error } = await supabase
        .from("courses")
        .select(
          "id, title, category, level, description, price, status, created_at, updated_at"
        )
        .eq("instructor_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const courseIds = (data || []).map((course) => course.id);

      let enrollments: { course_id: string }[] = [];

      if (courseIds.length > 0) {
        const { data: enrollmentData, error: enrollmentError } =
          await supabase
            .from("enrollments")
            .select("course_id")
            .in("course_id", courseIds)
            .eq("status", "active");

        if (enrollmentError) throw enrollmentError;

        enrollments = enrollmentData || [];
      }

      const updatedCourses: Course[] = (data || []).map((course) => ({
        id: course.id,
        title: course.title,
        category: course.category,
        level:
          course.level.charAt(0).toUpperCase() + course.level.slice(1),
        description: course.description || "",
        price: Number(course.price),
        status:
          course.status === "published"
            ? "Published"
            : course.status === "archived"
              ? "Archived"
              : "Draft",
        students: enrollments.filter(
          (enrollment) => enrollment.course_id === course.id
        ).length,
        updated: new Date(course.updated_at).toLocaleDateString(),
      }));

      setCourses(updatedCourses);
    } catch (error) {
      console.error("Loading courses failed:", error);
      setMessage("Unable to load courses. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }, [router, supabase]);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  const filteredCourses = useMemo(
    () =>
      courses.filter((course) =>
        course.title.toLowerCase().includes(search.toLowerCase())
      ),
    [courses, search]
  );

  const publishedCount = courses.filter(
    (course) => course.status === "Published"
  ).length;

  const resetForm = () => {
    setTitle("");
    setCategory("Development");
    setLevel("Beginner");
    setPrice("29");
    setDescription("");
    setEditingId(null);
    setShowForm(false);
  };

  const openCreateForm = () => {
    setMessage("");
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (course: Course) => {
    setMessage("");
    setEditingId(course.id);
    setTitle(course.title);
    setCategory(course.category);
    setLevel(course.level);
    setPrice(String(course.price));
    setDescription(course.description);
    setShowForm(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      setMessage("Please complete all required fields.");
      setMessageType("error");
      return;
    }

    const coursePrice = Number(price);

    if (!Number.isFinite(coursePrice) || coursePrice < 0) {
      setMessage("Please enter a valid course price.");
      setMessageType("error");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.push("/auth");
        return;
      }

      const courseData = {
        title: title.trim(),
        category,
        level: level.toLowerCase(),
        description: description.trim(),
        price: coursePrice,
      };

      if (editingId) {
        const { error } = await supabase
          .from("courses")
          .update(courseData)
          .eq("id", editingId)
          .eq("instructor_id", user.id);

        if (error) throw error;

        setMessage("Course updated successfully!");
      } else {
        const { error } = await supabase.from("courses").insert({
          ...courseData,
          instructor_id: user.id,
          status: "draft",
        });

        if (error) throw error;

        setMessage("Course created successfully!");
      }

      setMessageType("success");
      resetForm();
      await loadCourses();
    } catch (error) {
      console.error("Saving course failed:", error);
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving the course."
      );
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (id: string) => {
    const course = courses.find((item) => item.id === id);

    if (!course) return;

    const newStatus =
      course.status === "Published" ? "draft" : "published";

    setMessage("");

    const { error } = await supabase
      .from("courses")
      .update({
        status: newStatus,
        published_at:
          newStatus === "published" ? new Date().toISOString() : null,
      })
      .eq("id", id);

    if (error) {
      console.error("Publication update failed:", error);
      setMessage(error.message);
      setMessageType("error");
      return;
    }

    setMessage(
      newStatus === "published"
        ? "Course published successfully!"
        : "Course moved back to draft."
    );
    setMessageType("success");

    await loadCourses();
  };

  const deleteCourse = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    setMessage("");

    const { error } = await supabase
      .from("courses")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Deleting course failed:", error);
      setMessage(error.message);
      setMessageType("error");
      return;
    }

    setMessage("Course deleted successfully!");
    setMessageType("success");

    await loadCourses();
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
        {message && (
          <div
            className={`mb-5 rounded-xl border p-4 text-sm font-medium ${
              messageType === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <Link
          href="/dashboard/instructor"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
              <GraduationCap size={18} />
              INSTRUCTOR WORKSPACE
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Course Studio
            </h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Create, manage and publish your learning experiences.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            <Plus size={19} />
            Create New Course
          </button>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Total Courses
              </span>
              <BookOpen className="text-blue-600" size={21} />
            </div>
            <p className="text-3xl font-extrabold">{courses.length}</p>
            <p className="mt-1 text-xs text-slate-400">
              Courses in your studio
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Published Courses
              </span>
              <Eye className="text-emerald-600" size={21} />
            </div>
            <p className="text-3xl font-extrabold">{publishedCount}</p>
            <p className="mt-1 text-xs text-slate-400">
              Available to learners
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Total Students
              </span>
              <Users className="text-violet-600" size={21} />
            </div>
            <p className="text-3xl font-extrabold">
              {courses
                .reduce((total, course) => total + course.students, 0)
                .toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Across your courses
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold">Your Courses</h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage your course content and publication status.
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
                placeholder="Search courses..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm font-medium text-slate-500">
              Loading your courses from Supabase...
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col gap-5 p-5 transition hover:bg-slate-50/70 lg:flex-row lg:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 text-white">
                      <BookOpen size={25} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            course.status === "Published"
                              ? "bg-emerald-50 text-emerald-700"
                              : course.status === "Archived"
                                ? "bg-slate-100 text-slate-600"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {course.status}
                        </span>
                        <span className="text-xs text-slate-400">
                          {course.category} · {course.level}
                        </span>
                      </div>

                      <h3 className="truncate text-base font-bold text-slate-900">
                        {course.title}
                      </h3>

                      <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                        {course.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {course.students.toLocaleString()} students
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock3 size={14} />
                          Updated {course.updated}
                        </span>
                        <span className="font-semibold text-slate-600">
                          ${course.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    <button
                      onClick={() => openEditForm(course)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => togglePublish(course.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                        course.status === "Published"
                          ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                          : "bg-emerald-600 text-white hover:bg-emerald-700"
                      }`}
                    >
                      {course.status === "Published" ? (
                        <>
                          <EyeOff size={15} />
                          Unpublish
                        </>
                      ) : (
                        <>
                          <Eye size={15} />
                          Publish
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => deleteCourse(course.id)}
                      aria-label="Delete course"
                      className="rounded-lg border border-slate-200 p-2.5 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
<Link
  href={`/dashboard/instructor/studio/content?courseId=${course.id}`}
  className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
>
  <BookOpen size={16} />
  Manage Content
</Link>
                  </div>
                </div>
              ))}

              {filteredCourses.length === 0 && (
                <div className="p-12 text-center">
                  <FileText
                    className="mx-auto mb-3 text-slate-300"
                    size={36}
                  />
                  <h3 className="font-bold text-slate-700">
                    No courses found
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {search
                      ? "Try another search."
                      : "Create your first course to get started."}
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
            <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 p-6">
                <div>
                  <h2 className="text-xl font-extrabold">
                    {editingId ? "Edit Course" : "Create New Course"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Add the basic information about your course.
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close form"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 p-6">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Course Title
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="e.g. Complete React Development"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option>Development</option>
                      <option>Design</option>
                      <option>Business</option>
                      <option>Marketing</option>
                      <option>Data Science</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Difficulty Level
                    </label>
                    <select
                      value={level}
                      onChange={(event) => setLevel(event.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Course Price ($)
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Course Description
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Describe what learners will learn in this course..."
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={resetForm}
                    disabled={saving}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Save Changes"
                        : "Create Course"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
