
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Plus,
  Trash2,
  Pencil,
  PlayCircle,
  FileText,
  Link as LinkIcon,
  ChevronDown,
  ChevronUp,
  X,
  Save,
  GraduationCap,
  Layers,
} from "lucide-react";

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

const initialModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: HTML Fundamentals",
    lessons: [
      {
        id: "lesson-1",
        title: "Introduction to HTML",
        type: "Video",
        url: "https://example.com/video-1",
      },
      {
        id: "lesson-2",
        title: "HTML Elements and Tags",
        type: "Reading",
        url: "",
      },
      {
        id: "lesson-3",
        title: "HTML Learning Resources",
        type: "Resource",
        url: "https://example.com/html-guide.pdf",
      },
    ],
  },
  {
    id: "module-2",
    title: "Module 2: CSS Fundamentals",
    lessons: [
      {
        id: "lesson-4",
        title: "Introduction to CSS",
        type: "Video",
        url: "https://example.com/video-2",
      },
    ],
  },
];

export default function CourseContentPage() {
  const [modules, setModules] = useState<Module[]>(initialModules);
  const [expanded, setExpanded] = useState<string[]>(["module-1"]);
  const [showModuleForm, setShowModuleForm] = useState(false);
  const [showLessonForm, setShowLessonForm] = useState(false);
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const [moduleTitle, setModuleTitle] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonType, setLessonType] = useState<Lesson["type"]>("Video");
  const [lessonUrl, setLessonUrl] = useState("");

  const totalLessons = modules.reduce(
    (total, module) => total + module.lessons.length,
    0
  );

  const toggleModule = (id: string) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const addModule = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!moduleTitle.trim()) return;

    const newModule: Module = {
      id: crypto.randomUUID(),
      title: moduleTitle.trim(),
      lessons: [],
    };

    setModules((previous) => [...previous, newModule]);
    setExpanded((previous) => [...previous, newModule.id]);
    setModuleTitle("");
    setShowModuleForm(false);
  };

  const openLessonForm = (moduleId: string) => {
    setActiveModule(moduleId);
    setLessonTitle("");
    setLessonType("Video");
    setLessonUrl("");
    setShowLessonForm(true);
  };

  const addLesson = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!activeModule || !lessonTitle.trim()) return;

    const newLesson: Lesson = {
      id: crypto.randomUUID(),
      title: lessonTitle.trim(),
      type: lessonType,
      url: lessonUrl.trim(),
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
  };

  const deleteModule = (moduleId: string) => {
    if (!window.confirm("Delete this module and all its lessons?")) return;
    setModules((previous) =>
      previous.filter((module) => module.id !== moduleId)
    );
  };

  const deleteLesson = (moduleId: string, lessonId: string) => {
    setModules((previous) =>
      previous.map((module) =>
        module.id === moduleId
          ? {
              ...module,
              lessons: module.lessons.filter(
                (lesson) => lesson.id !== lessonId
              ),
            }
          : module
      )
    );
  };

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
            <p className="text-3xl font-extrabold">
              {modules.reduce(
                (total, module) =>
                  total +
                  module.lessons.filter((lesson) => lesson.type === "Video")
                    .length,
                0
              )}
            </p>
            <p className="mt-1 text-sm text-slate-500">Video Lessons</p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <h2 className="text-lg font-extrabold">
              Complete Full-Stack Web Development
            </h2>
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
                                {lesson.url && (
                                  <a
                                    href={lesson.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                                  >
                                    <LinkIcon size={12} />
                                    Open link
                                  </a>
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
                <Layers
                  size={36}
                  className="mx-auto mb-3 text-slate-300"
                />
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
                placeholder="e.g. Module 3: JavaScript Basics"
                className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                Create Module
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
                onChange={(event) =>
                  setLessonType(event.target.value as Lesson["type"])
                }
                className="mb-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="Video">Video Lesson</option>
                <option value="Reading">Reading Material</option>
                <option value="Resource">Downloadable Resource</option>
              </select>

              <label className="mb-2 block text-sm font-semibold">
                Video or Resource URL (optional)
              </label>
              <input
                type="url"
                value={lessonUrl}
                onChange={(event) => setLessonUrl(event.target.value)}
                placeholder="https://example.com/resource"
                className="mb-6 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                <Save size={17} />
                Add Lesson
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
