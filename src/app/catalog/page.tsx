
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import CourseCard from "@/components/courses/CourseCard";
import CourseGrid from "@/components/courses/CourseGrid";
import CourseFilters from "@/components/courses/CourseFilters";
import { courses } from "@/data/courses";

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        course.title.toLowerCase().includes(searchText) ||
        course.instructor.toLowerCase().includes(searchText) ||
        course.category.toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All" || course.category === category;

      const matchesLevel =
        level === "All" || course.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, category, level]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Catalog hero */}
      <section className="bg-[#08152F] px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mt-9 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <Sparkles size={16} />
              Explore your potential
            </span>

            <h1 className="mt-6 text-4xl leading-tight font-black md:text-6xl">
              Discover courses.
              <br />
              <span className="text-blue-400">Unlock your future.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Explore practical courses, learn from experienced instructors
              and build the skills that move your career forward.
            </p>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <BookOpen className="text-blue-400" size={23} />
              <p className="mt-3 text-2xl font-black">500+</p>
              <p className="text-xs text-slate-400">Courses</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <GraduationCap className="text-blue-400" size={23} />
              <p className="mt-3 text-2xl font-black">100+</p>
              <p className="text-xs text-slate-400">Instructors</p>
            </div>

            <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 p-4 sm:col-span-1">
              <Sparkles className="text-blue-400" size={23} />
              <p className="mt-3 text-2xl font-black">All levels</p>
              <p className="text-xs text-slate-400">Learn your way</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog content */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <CourseFilters
          search={search}
          category={category}
          level={level}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onLevelChange={setLevel}
        />

        <div className="mt-12">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-slate-900">
                Explore all courses
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Find the right course for your learning journey.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              {filteredCourses.length} courses found
            </span>
          </div>

          <CourseGrid courses={filteredCourses} />
        </div>
      </section>
    </main>
  );
}
