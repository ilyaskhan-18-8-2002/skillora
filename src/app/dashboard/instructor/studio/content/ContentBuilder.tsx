
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Plus,
  Trash2,
  PlayCircle,
  FileText,
  Link as LinkIcon,
  ChevronDown,
  ChevronUp,
  X,
  Save,
  GraduationCap,
  Layers,
  Upload,
  File,
  ExternalLink,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Lesson = {
  id: string;
  title: string;
  type: "Video" | "Reading" | "Resource";
  url: string;
};

type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

type CourseRecord = {
  id: string;
  title: string;
};

const MAX_FILE_SIZE = 20 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [
  "pdf",
  "doc",
  "docx",
  "ppt",
  "pptx",
  "zip",
];

export default function ContentBuilder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseId = searchParams.get("courseId");

  const supabase = useMemo(() => createClient(), []);

  const [course, setCourse] = useState<CourseRecord | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showModuleForm, setShowModuleForm] = useState(false);
  const [showLessonForm, setShowLessonForm] = useState(false);
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const [moduleTitle, setModuleTitle] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonType, setLessonType] = useState<Lesson["type"]>("Video");
  const [lessonUrl, setLessonUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const totalLessons = modules.reduce(
    (total, module) => total + module.lessons.length,
    0
  );

  const videoLessons = modules.reduce(
    (total, module) =>
      total +
      module.lessons.filter((lesson) => lesson.type === "Video").length,
    0
  );

  // Load the selected course, its modules and lessons.
  const loadContent = useCallback(async () => {
    if (!courseId) {
      setError(
        "Course ID is missing. Please open Content Builder from Course Studio."
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/auth");
        return;
      }

      const { data: courseData, error: courseError } = await supabase
        .from("courses")
        .select("id, title")
        .eq("id", courseId)
        .eq("instructor_id", user.id)
        .single();

      if (courseError || !courseData) {
        throw new Error(
          "Course not found or you do not have permission to manage it."
        );
      }

      setCourse(courseData);

      const { data: moduleData, error: moduleError } = await supabase
        .from("modules")
        .select("id, title, sort_order")
        .eq("course_id", courseId)
        .order("sort_order", { ascending: true });

      if (moduleError) throw moduleError;

      const moduleIds = (moduleData ?? []).map((item) => item.id);

      let lessonData: {
        id: string;
        module_id: string;
        title: string;
        content_type: string;
        video_url: string | null;
        resource_url: string | null;
        sort_order: number;
      }[] = [];

      if (moduleIds.length > 0) {
        const { data, error: lessonError } = await supabase
          .from("lessons")
          .select(
            "id, module_id, title, content_type, video_url, resource_url, sort_order"
          )
          .in("module_id", moduleIds)
          .order("sort_order", { ascending: true });

        if (lessonError) throw lessonError;

        lessonData = data ?? [];
      }

      const formattedModules: Module[] = (moduleData ?? []).map((item) => ({
        id: item.id,
        title: item.title,
        lessons: lessonData
          .filter((lesson) => lesson.module_id === item.id)
          .map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            type:
              lesson.content_type === "video"
                ? "Video"
                : lesson.content_type === "resource"
                  ? "Resource"
                  : "Reading",
            url:
              lesson.content_type === "video"
                ? lesson.video_url ?? ""
                : lesson.content_type === "resource"
                  ? lesson.resource_url ?? ""
                  : "",
          })),
      }));

      setModules(formattedModules);

      setExpanded((previous) =>
        previous.length > 0
          ? previous.filter((id) =>
              formattedModules.some((item) => item.id === id)
            )
          : formattedModules.length > 0
            ? [formattedModules[0].id]
            : []
      );
    } catch (err) {
      console.error("Content loading error:", err);
      setError(
        err instanceof Error ? err.message : "Could not load course content."
      );
    } finally {
      setLoading(false);
    }
  }, [courseId, router, supabase]);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  // Open a private resource using a temporary signed URL.
  const openResource = async (filePath: string) => {
    setError("");
    setMessage("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Please log in again.");
      }

      const { data, error: signedUrlError } = await supabase.storage
        .from("course-resources")
        .createSignedUrl(filePath, 60);

      if (signedUrlError) throw signedUrlError;

      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Resource opening error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Could not open this resource."
      );
    }
  };

  const toggleModule = (id: string) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Create a module in Supabase.
  const addModule = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!courseId || !moduleTitle.trim()) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const { data: lastModule, error: orderError } = await supabase
        .from("modules")
        .select("sort_order")
        .eq("course_id", courseId)
        .order("sort_order", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (orderError) throw orderError;

      const { data, error: insertError } = await supabase
        .from("modules")
        .insert({
          course_id: courseId,
          title: moduleTitle.trim(),
          sort_order: (lastModule?.sort_order ?? 0) + 1,
        })
        .select("id, title")
        .single();

      if (insertError) throw insertError;

      setModules((previous) => [
        ...previous,
        { id: data.id, title: data.title, lessons: [] },
      ]);

      setExpanded((previous) => [...previous, data.id]);
      setModuleTitle("");
      setShowModuleForm(false);
      setMessage("Module created and saved successfully.");
    } catch (err) {
      console.error("Module creation error:", err);
      setError(
        err instanceof Error ? err.message : "Could not create module."
      );
    } finally {
      setSaving(false);
    }
  };

  const openLessonForm = (moduleId: string) => {
    setActiveModule(moduleId);
    setLessonTitle("");
    setLessonType("Video");
    setLessonUrl("");
    setSelectedFile(null);
    setShowLessonForm(true);
  };

  // Upload a resource if selected, then create its lesson record.
  const addLesson = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!activeModule || !lessonTitle.trim()) return;

    setSaving(true);
    setError("");
    setMessage("");

    let uploadedResourcePath: string | null = null;

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Your session has expired. Please log in again.");
      }

      if (lessonType === "Resource" && !selectedFile) {
        throw new Error("Please select a file to upload.");
      }

      if (selectedFile) {
        const extension = selectedFile.name
          .split(".")
          .pop()
          ?.toLowerCase();

        if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
          throw new Error(
            "Unsupported file. Please select a PDF, DOC, DOCX, PPT, PPTX or ZIP file."
          );
        }

        if (selectedFile.size > MAX_FILE_SIZE) {
          throw new Error("The file must be smaller than 20 MB.");
        }

        const safeFileName = selectedFile.name.replace(
          /[^a-zA-Z0-9._-]/g,
          "_"
        );

        const filePath = `${user.id}/${courseId}/${crypto.randomUUID()}-${safeFileName}`;

        const { error: uploadError } = await supabase.storage
          .from("course-resources")
          .upload(filePath, selectedFile);

        if (uploadError) throw uploadError;

        uploadedResourcePath = filePath;
      }

      const { data: lastLesson, error: orderError } = await supabase
        .from("lessons")
        .select("sort_order")
        .eq("module_id", activeModule)
        .order("sort_order", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (orderError) throw orderError;

      const contentType =
        lessonType === "Video"
          ? "video"
          : lessonType === "Resource"
            ? "resource"
            : "reading";

      const { data, error: insertError } = await supabase
        .from("lessons")
        .insert({
          module_id: activeModule,
          title: lessonTitle.trim(),
          content_type: contentType,
          video_url:
            lessonType === "Video" ? lessonUrl.trim() || null : null,
          resource_url:
            lessonType === "Resource" ? uploadedResourcePath : null,
          sort_order: (lastLesson?.sort_order ?? 0) + 1,
        })
        .select(
          "id, module_id, title, content_type, video_url, resource_url"
        )
        .single();

      if (insertError) throw insertError;

      const newLesson: Lesson = {
        id: data.id,
        title: data.title,
        type: lessonType,
        url:
          lessonType === "Video"
            ? data.video_url ?? ""
            : lessonType === "Resource"
              ? data.resource_url ?? ""
              : "",
      };

      setModules((previous) =>
        previous.map((module) =>
          module.id === activeModule
            ? { ...module, lessons: [...module.lessons, newLesson] }
            : module
        )
      );

      setExpanded((previous) =>
        previous.includes(activeModule)
          ? previous
          : [...previous, activeModule]
      );

      setShowLessonForm(false);
      setActiveModule(null);
      setSelectedFile(null);
      setLessonUrl("");
      setMessage("Lesson created and saved successfully.");
    } catch (err) {
      console.error("Lesson creation error:", err);

      // Remove the uploaded file if the lesson record could not be saved.
      if (uploadedResourcePath) {
        const { error: cleanupError } = await supabase.storage
          .from("course-resources")
          .remove([uploadedResourcePath]);

        if (cleanupError) {
          console.error("Uploaded file cleanup failed:", cleanupError);
        }
      }

      setError(
        err instanceof Error ? err.message : "Could not create lesson."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete a module and its lessons.
  const deleteModule = async (moduleId: string) => {
    if (
      !window.confirm(
        "Delete this module and all its lessons? This cannot be undone."
      )
    ) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const { data: resourceLessons, error: resourceError } = await supabase
        .from("lessons")
        .select("resource_url")
        .eq("module_id", moduleId)
        .eq("content_type", "resource");

      if (resourceError) throw resourceError;

      const paths = (resourceLessons ?? [])
        .map((lesson) => lesson.resource_url)
        .filter((path): path is string => Boolean(path));

      if (paths.length > 0) {
        const { error: storageError } = await supabase.storage
          .from("course-resources")
          .remove(paths);

        if (storageError) throw storageError;
      }

      const { error: lessonError } = await supabase
        .from("lessons")
        .delete()
        .eq("module_id", moduleId);

      if (lessonError) throw lessonError;

      const { error: moduleError } = await supabase
        .from("modules")
        .delete()
        .eq("id", moduleId)
        .eq("course_id", courseId);

      if (moduleError) throw moduleError;

      setModules((previous) =>
        previous.filter((module) => module.id !== moduleId)
      );

      setExpanded((previous) => previous.filter((id) => id !== moduleId));
      setMessage("Module and its lessons deleted successfully.");
    } catch (err) {
      console.error("Module deletion error:", err);
      setError(
        err instanceof Error ? err.message : "Could not delete module."
      );
    }
  };

  // Delete a lesson and its uploaded resource, if any.
  const deleteLesson = async (moduleId: string, lessonId: string) => {
    if (!window.confirm("Delete this lesson?")) return;

    setError("");
    setMessage("");

    try {
      const lesson = modules
        .find((module) => module.id === moduleId)
        ?.lessons.find((item) => item.id === lessonId);

      if (lesson?.type === "Resource" && lesson.url) {
        const { error: storageError } = await supabase.storage
          .from("course-resources")
          .remove([lesson.url]);

        if (storageError) throw storageError;
      }

      const { error: deleteError } = await supabase
        .from("lessons")
        .delete()
        .eq("id", lessonId);

      if (deleteError) throw deleteError;

      setModules((previous) =>
        previous.map((module) =>
          module.id === moduleId
            ? {
                ...module,
                lessons: module.lessons.filter(
                  (item) => item.id !== lessonId
                ),
              }
            : module
        )
      );

      setMessage("Lesson deleted successfully.");
    } catch (err) {
      console.error("Lesson deletion error:", err);
      setError(
        err instanceof Error ? err.message : "Could not delete lesson."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb]">
        <p className="font-semibold text-slate-500">
          Loading course content...
        </p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f7fb] px-5 text-center">
        <BookOpen size={40} className="mb-4 text-slate-300" />
        <h1 className="text-xl font-extrabold">Course unavailable</h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">{error}</p>
        <Link
          href="/dashboard/instructor/studio"
          className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white"
        >
          Back to Course Studio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <main className="mx-auto max-w-6xl px-5 py-8 lg:px-10">
        <Link
          href="/dashboard/instructor/studio"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Course Studio
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-600">
              <GraduationCap size={18} />
              COURSE MANAGEMENT
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Course Content Builder
            </h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Organize your curriculum into modules and lessons.
            </p>
          </div>

          <button
            onClick={() => setShowModuleForm(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
          >
            <Plus size={19} />
            Add Module
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            {message}
          </div>
        )}

        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Layers className="mb-3 text-blue-600" size={23} />
            <p className="text-3xl font-extrabold">{modules.length}</p>
            <p className="mt-1 text-sm text-slate-500">Total Modules</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <BookOpen className="mb-3 text-violet-600" size={23} />
            <p className="text-3xl font-extrabold">{totalLessons}</p>
            <p className="mt-1 text-sm text-slate-500">Total Lessons</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <PlayCircle className="mb-3 text-emerald-600" size={23} />
            <p className="text-3xl font-extrabold">{videoLessons}</p>
            <p className="mt-1 text-sm text-slate-500">Video Lessons</p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <h2 className="text-lg font-extrabold">{course.title}</h2>
            <p className="mt-1 text-sm text-slate-500">
              Course curriculum · Manage your learning content
            </p>
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            {modules.map((module, index) => {
              const isExpanded = expanded.includes(module.id);

              return (
                <div
                  key={module.id}
                  className="overflow-hidden rounded-xl border border-slate-200"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4">
                    <button
                      onClick={() => toggleModule(module.id)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-extrabold text-blue-700">
                        {index + 1}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-slate-800">
                          {module.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {module.lessons.length} lessons
                        </p>
                      </div>

                      {isExpanded ? (
                        <ChevronUp size={19} className="ml-auto text-slate-400" />
                      ) : (
                        <ChevronDown size={19} className="ml-auto text-slate-400" />
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openLessonForm(module.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700"
                      >
                        <Plus size={15} />
                        Add Lesson
                      </button>

                      <button
                        onClick={() => deleteModule(module.id)}
                        aria-label="Delete module"
                        className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="divide-y divide-slate-100">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <div
                          key={lesson.id}
                          className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                              {lesson.type === "Video" ? (
                                <PlayCircle size={18} />
                              ) : lesson.type === "Reading" ? (
                                <BookOpen size={18} />
                              ) : (
                                <FileText size={18} />
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-700">
                                {lessonIndex + 1}. {lesson.title}
                              </p>

                              <div className="mt-1 flex items-center gap-2">
                                <span className="text-xs text-slate-400">
                                  {lesson.type}
                                </span>

                                {lesson.type === "Video" && lesson.url && (
                                  <a
                                    href={lesson.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                                  >
                                    <LinkIcon size={12} />
                                    Open video
                                  </a>
                                )}

                                {lesson.type === "Resource" && lesson.url && (
                                  <button
                                    type="button"
                                    onClick={() => openResource(lesson.url)}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline"
                                  >
                                    <ExternalLink size={12} />
                                    Open Resource
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() =>
                              deleteLesson(module.id, lesson.id)
                            }
                            aria-label="Delete lesson"
                            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}

                      {module.lessons.length === 0 && (
                        <p className="p-6 text-center text-sm text-slate-400">
                          No lessons yet. Add your first lesson to this module.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {modules.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center">
                <Layers size={36} className="mx-auto mb-3 text-slate-300" />
                <h3 className="font-bold text-slate-700">
                  No modules created yet
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Start building your curriculum by adding a module.
                </p>
              </div>
            )}
          </div>
        </section>

        {showModuleForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
            <form
              onSubmit={addModule}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-extrabold">Add New Module</h2>
                <button
                  type="button"
                  onClick={() => setShowModuleForm(false)}
                  aria-label="Close"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              <label className="mb-2 block text-sm font-semibold">
                Module Title
              </label>
              <input
                required
                autoFocus
                value={moduleTitle}
                onChange={(event) => setModuleTitle(event.target.value)}
                placeholder="e.g. Module 1: HTML Fundamentals"
                className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : "Create Module"}
              </button>
            </form>
          </div>
        )}

        {showLessonForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
            <form
              onSubmit={addLesson}
              className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-extrabold">Add New Lesson</h2>
                <button
                  type="button"
                  onClick={() => setShowLessonForm(false)}
                  aria-label="Close"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              <label className="mb-2 block text-sm font-semibold">
                Lesson Title
              </label>
              <input
                required
                autoFocus
                value={lessonTitle}
                onChange={(event) => setLessonTitle(event.target.value)}
                placeholder="e.g. Understanding HTML Elements"
                className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />

              <label className="mb-2 block text-sm font-semibold">
                Lesson Type
              </label>
              <select
                value={lessonType}
                onChange={(event) => {
                  setLessonType(event.target.value as Lesson["type"]);
                  setSelectedFile(null);
                  setLessonUrl("");
                }}
                className="mb-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="Video">Video Lesson</option>
                <option value="Reading">Reading Material</option>
                <option value="Resource">Downloadable Resource</option>
              </select>

              {lessonType === "Resource" ? (
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-semibold">
                    Upload PDF or Document
                  </label>

                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-7 text-center transition hover:border-blue-400 hover:bg-blue-50">
                    <Upload size={27} className="mb-2 text-blue-600" />
                    <span className="text-sm font-bold text-slate-700">
                      Choose a file
                    </span>
                    <span className="mt-1 text-xs text-slate-400">
                      PDF, DOC, DOCX, PPT, PPTX or ZIP · Maximum 20 MB
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.zip"
                      className="hidden"
                      onChange={(event) =>
                        setSelectedFile(event.target.files?.[0] ?? null)
                      }
                    />
                  </label>

                  {selectedFile && (
                    <div className="mt-3 flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                      <FileText size={18} />
                      <span className="min-w-0 truncate font-medium">
                        {selectedFile.name}
                      </span>
                      <span className="ml-auto shrink-0 text-xs">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-semibold">
                    Video URL (optional)
                  </label>
                  <input
                    type="url"
                    value={lessonUrl}
                    onChange={(event) => setLessonUrl(event.target.value)}
                    placeholder="https://example.com/video"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving..." : "Add Lesson"}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
