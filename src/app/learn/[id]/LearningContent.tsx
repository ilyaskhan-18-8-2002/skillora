
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  FileText,
  Menu,
  Play,
  PlayCircle,
  Video,
  X,
} from "lucide-react";

type Lesson = {
  id: string;
  title: string;
  duration: string;
  type: "video" | "reading" | "resource";
};

type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

const modules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: Getting Started",
    lessons: [
      { id: "lesson-1", title: "Welcome to the Course", duration: "5 min", type: "video" },
      { id: "lesson-2", title: "Course Introduction and Roadmap", duration: "8 min", type: "video" },
      { id: "lesson-3", title: "What You Will Learn", duration: "4 min", type: "reading" },
    ],
  },
  {
    id: "module-2",
    title: "Module 2: Core Fundamentals",
    lessons: [
      { id: "lesson-4", title: "Understanding the Fundamentals", duration: "12 min", type: "video" },
      { id: "lesson-5", title: "Important Concepts Explained", duration: "10 min", type: "video" },
      { id: "lesson-6", title: "Practice and Exercises", duration: "15 min", type: "resource" },
    ],
  },
  {
    id: "module-3",
    title: "Module 3: Practical Project",
    lessons: [
      { id: "lesson-7", title: "Building Your First Project", duration: "20 min", type: "video" },
      { id: "lesson-8", title: "Final Project and Next Steps", duration: "15 min", type: "video" },
    ],
  },
];

export default function LearningContent({ courseId }: { courseId: string }) {
  const courseTitle =
    courseId === "react-typescript"
      ? "React and TypeScript Masterclass"
      : courseId === "ui-ux-design"
        ? "UI/UX Design Fundamentals"
        : courseId === "python-data-science"
          ? "Python for Data Science"
          : "Complete Full-Stack Web Development";

  const [activeLessonId, setActiveLessonId] = useState("lesson-1");
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [expandedModules, setExpandedModules] = useState<string[]>(["module-1"]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const allLessons = modules.flatMap((module) => module.lessons);
  const activeLesson = allLessons.find((lesson) => lesson.id === activeLessonId) ?? allLessons[0];
  const currentIndex = allLessons.findIndex((lesson) => lesson.id === activeLessonId);
  const progress = Math.round((completedLessons.length / allLessons.length) * 100);

  function toggleModule(moduleId: string) {
    setExpandedModules((previous) =>
      previous.includes(moduleId)
        ? previous.filter((id) => id !== moduleId)
        : [...previous, moduleId]
    );
  }

  function markComplete() {
    if (!completedLessons.includes(activeLessonId)) {
      setCompletedLessons((previous) => [...previous, activeLessonId]);
    }
  }

  function goToNextLesson() {
    if (currentIndex < allLessons.length - 1) {
      setActiveLessonId(allLessons[currentIndex + 1].id);

      const nextLessonId = allLessons[currentIndex + 1].id;
      const nextModule = modules.find((module) =>
        module.lessons.some((lesson) => lesson.id === nextLessonId)
      );

      if (nextModule && !expandedModules.includes(nextModule.id)) {
        setExpandedModules((previous) => [...previous, nextModule.id]);
      }
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="flex h-16 items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Toggle course menu"
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <Link href="/dashboard/learner" className="flex items-center gap-2 text-xl font-extrabold text-blue-700">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <BookOpen size={20} />
              </span>
              Skillora
            </Link>

            <div className="hidden h-8 w-px bg-slate-200 md:block" />
            <div className="hidden md:block">
              <p className="max-w-md truncate text-sm font-semibold text-slate-800">{courseTitle}</p>
              <p className="text-xs text-slate-500">Your learning workspace</p>
            </div>
          </div>

          <Link href="/dashboard/learner" className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700">
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">My Learning</span>
          </Link>
        </div>
      </header>

      <div className="flex">
        {sidebarOpen && (
          <button
            aria-label="Close course menu"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          />
        )}

        <aside className={`fixed bottom-0 left-0 top-16 z-30 w-80 overflow-y-auto border-r border-slate-200 bg-white transition-transform duration-300 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="border-b border-slate-200 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Course Curriculum</p>
            <h2 className="mt-2 text-lg font-bold">{courseTitle}</h2>

            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-600">Your progress</span>
              <span className="font-bold text-blue-700">{progress}%</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
            </div>

            <p className="mt-2 text-xs text-slate-500">{completedLessons.length} of {allLessons.length} lessons completed</p>
          </div>

          <div className="p-3">
            {modules.map((module, moduleIndex) => {
              const isExpanded = expandedModules.includes(module.id);
              const completedInModule = module.lessons.filter((lesson) => completedLessons.includes(lesson.id)).length;

              return (
                <div key={module.id} className="mb-3 overflow-hidden rounded-xl border border-slate-200">
                  <button onClick={() => toggleModule(module.id)} className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-slate-50">
                    <div>
                      <p className="text-xs font-semibold text-blue-600">MODULE {moduleIndex + 1}</p>
                      <p className="mt-1 text-sm font-bold text-slate-800">{module.title.replace(`Module ${moduleIndex + 1}: `, "")}</p>
                      <p className="mt-1 text-xs text-slate-500">{completedInModule}/{module.lessons.length} completed</p>
                    </div>
                    {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </button>

                  {isExpanded && (
                    <div className="border-t border-slate-100 bg-slate-50/70 p-2">
                      {module.lessons.map((lesson) => {
                        const isActive = activeLessonId === lesson.id;
                        const isCompleted = completedLessons.includes(lesson.id);

                        return (
                          <button
                            key={lesson.id}
                            onClick={() => {
                              setActiveLessonId(lesson.id);
                              setSidebarOpen(false);
                            }}
                            className={`mb-1 flex w-full items-center gap-3 rounded-lg p-3 text-left ${isActive ? "bg-blue-100 text-blue-800" : "text-slate-600 hover:bg-white"}`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 size={18} className="shrink-0 text-green-600" />
                            ) : lesson.type === "video" ? (
                              <PlayCircle size={18} className="shrink-0" />
                            ) : lesson.type === "reading" ? (
                              <BookOpen size={18} className="shrink-0" />
                            ) : (
                              <FileText size={18} className="shrink-0" />
                            )}

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold">{lesson.title}</span>
                              <span className="mt-1 block text-xs text-slate-500">{lesson.duration}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">
          <div className="mx-auto max-w-5xl">
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                <Link href="/dashboard/learner" className="hover:text-blue-700">My Learning</Link>
                <ChevronRight size={15} />
                <span>Course Player</span>
              </div>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    <Play size={12} /> NOW LEARNING
                  </span>
                  <h1 className="mt-3 text-2xl font-extrabold tracking-tight md:text-3xl">{activeLesson.title}</h1>
                  <p className="mt-2 text-sm text-slate-500">{courseTitle} · {activeLesson.duration}</p>
                </div>

                <span className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">
                  Lesson {currentIndex + 1} of {allLessons.length}
                </span>
              </div>
            </div>

            <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 shadow-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.3),transparent_60%)]" />
              <div className="relative z-10 px-6 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md">
                  {activeLesson.type === "video" ? <Play size={32} fill="currentColor" /> : activeLesson.type === "reading" ? <BookOpen size={32} /> : <FileText size={32} />}
                </div>
                <h2 className="mt-6 text-xl font-bold text-white md:text-2xl">{activeLesson.title}</h2>
                <p className="mt-2 text-sm text-blue-100">{activeLesson.type === "video" ? "Video lesson preview" : activeLesson.type === "reading" ? "Reading lesson" : "Learning resource"}</p>
                <p className="mt-4 text-xs text-blue-200">Your course content will appear here.</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <div className="h-full bg-blue-400 transition-all" style={{ width: completedLessons.includes(activeLessonId) ? "100%" : "0%" }} />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                {activeLesson.type === "video" ? <Video size={18} /> : activeLesson.type === "reading" ? <BookOpen size={18} /> : <FileText size={18} />}
                <span className="capitalize">{activeLesson.type} lesson</span>
                <span>·</span>
                <Clock3 size={16} />
                <span>{activeLesson.duration}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={markComplete}
                  disabled={completedLessons.includes(activeLessonId)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${completedLessons.includes(activeLessonId) ? "cursor-not-allowed bg-green-50 text-green-700" : "bg-blue-600 text-white hover:bg-blue-700"}`}
                >
                  <CheckCircle2 size={17} />
                  {completedLessons.includes(activeLessonId) ? "Completed" : "Mark as Complete"}
                </button>

                <button
                  onClick={goToNextLesson}
                  disabled={currentIndex === allLessons.length - 1}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next Lesson <ArrowRight size={17} />
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-2">
                <h2 className="text-lg font-bold">About this lesson</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Welcome to this lesson in your learning journey. Follow the course curriculum, complete each lesson, and work through the learning materials to build your knowledge step by step.
                </p>
                <div className="mt-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4">
                  <BookOpen className="mt-0.5 shrink-0 text-blue-700" size={20} />
                  <div>
                    <p className="text-sm font-bold text-blue-900">Learning tip</p>
                    <p className="mt-1 text-sm leading-6 text-blue-800">Take notes while studying and mark the lesson complete when you have finished it.</p>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-bold">Your progress</h2>
                <div className="mt-5 text-center">
                  <p className="text-4xl font-extrabold text-blue-700">{progress}%</p>
                  <p className="mt-1 text-sm text-slate-500">Course completed</p>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-4 text-center text-sm text-slate-500">{completedLessons.length} of {allLessons.length} lessons done</p>
              </section>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
              <button
                onClick={() => {
                  if (currentIndex > 0) setActiveLessonId(allLessons[currentIndex - 1].id);
                }}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700 disabled:opacity-30"
              >
                <ArrowLeft size={17} /> Previous Lesson
              </button>

              <button
                onClick={goToNextLesson}
                disabled={currentIndex === allLessons.length - 1}
                className="flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 disabled:opacity-30"
              >
                Next Lesson <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
