
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  PlayCircle,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

import { courses } from "@/data/courses";

const modules = [
  {
    title: "Getting Started",
    lessons: [
      "Introduction to the course",
      "Understanding the fundamentals",
      "Setting up your learning environment",
    ],
  },
  {
    title: "Core Concepts",
    lessons: [
      "Essential concepts and terminology",
      "Understanding the workflow",
      "Practical demonstrations",
    ],
  },
  {
    title: "Hands-on Projects",
    lessons: [
      "Building your first project",
      "Working with real-world examples",
      "Common mistakes and best practices",
    ],
  },
  {
    title: "Advanced Skills",
    lessons: [
      "Advanced techniques",
      "Final practical project",
      "Next steps and career guidance",
    ],
  },
];

export default function CourseDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <p className="text-lg font-semibold text-blue-600">
            Loading course details...
          </p>
        </div>
      }
    >
      <CourseDetailsContent params={params} />
    </Suspense>
  );
}

async function CourseDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = courses.find((item) => item.id === id);

  if (!course) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-[#08152F] px-6 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to courses
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_0.8fr]">
            <div>
              <span className="rounded-full bg-blue-500/15 px-4 py-2 text-xs font-bold text-blue-300">
                {course.category}
              </span>

              <h1 className="mt-6 text-4xl leading-tight font-black md:text-5xl">
                {course.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                {course.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <Star size={17} className="fill-amber-400 text-amber-400" />
                  <strong className="text-white">{course.rating}</strong>
                  Rating
                </span>

                <span className="flex items-center gap-2">
                  <Users size={17} />
                  {course.students.toLocaleString()} students
                </span>

                <span className="flex items-center gap-2">
                  <Clock3 size={17} />
                  {course.duration}
                </span>
              </div>

              <p className="mt-7 text-sm text-slate-300">
                Created by{" "}
                <strong className="text-white">{course.instructor}</strong>
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur">
              <div className="flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-800">
                <GraduationCap size={85} className="text-white/90" />
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-3xl font-black">
                  ${course.price.toFixed(2)}
                </span>
                <span className="text-lg text-slate-400 line-through">
                  ${course.oldPrice.toFixed(2)}
                </span>
              </div>

              <Link
                href="/auth"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Enroll in Course <ArrowRight size={18} />
              </Link>

              <p className="mt-4 text-center text-xs text-slate-400">
                Sign in to continue with enrollment.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm text-slate-300">
                <p className="flex items-center gap-3">
                  <PlayCircle size={18} /> On-demand learning
                </p>
                <p className="flex items-center gap-3">
                  <BookOpen size={18} /> Structured course curriculum
                </p>
                <p className="flex items-center gap-3">
                  <ShieldCheck size={18} /> Learn at your own pace
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <div className="rounded-3xl border border-slate-200 bg-white p-7">
            <h2 className="text-2xl font-black text-slate-900">
              What you'll learn
            </h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {[
                "Understand the essential concepts",
                "Build practical, real-world skills",
                "Work through hands-on exercises",
                "Apply your knowledge to projects",
                "Improve your problem-solving skills",
                "Develop confidence in your chosen field",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  Course curriculum
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Explore the learning journey and course modules.
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                {modules.length} modules
              </span>
            </div>

            <div className="mt-7 space-y-4">
              {modules.map((module, index) => (
                <details
                  key={module.title}
                  open={index === 0}
                  className="group rounded-2xl border border-slate-200"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                    <div>
                      <p className="font-bold text-slate-900">
                        {index + 1}. {module.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {module.lessons.length} lessons
                      </p>
                    </div>

                    <span className="text-blue-600 transition group-open:rotate-90">
                      <ArrowRight size={19} />
                    </span>
                  </summary>

                  <div className="space-y-4 border-t border-slate-100 px-5 py-5">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lesson}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <PlayCircle
                            size={18}
                            className="shrink-0 text-blue-500"
                          />
                          <span className="text-sm text-slate-600">
                            {lesson}
                          </span>
                        </div>

                        <span className="text-xs text-slate-400">
                          {lessonIndex + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-7">
          <h2 className="text-xl font-black text-slate-900">
            Your instructor
          </h2>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-xl font-black text-blue-700">
              {course.instructor.charAt(0)}
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                {course.instructor}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Course instructor
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5 border-t border-slate-100 pt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Course level</span>
              <strong className="text-slate-800">{course.level}</strong>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Duration</span>
              <strong className="text-slate-800">{course.duration}</strong>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Students</span>
              <strong className="text-slate-800">
                {course.students.toLocaleString()}
              </strong>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
