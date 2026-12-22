
import CourseCard, { type Course } from "./CourseCard";
import { BookOpen } from "lucide-react";

type CourseGridProps = {
  courses: Course[];
};

export default function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
        <div className="rounded-2xl bg-blue-50 p-5 text-blue-600">
          <BookOpen size={35} />
        </div>

        <h3 className="mt-5 text-xl font-extrabold text-slate-900">
          No courses found
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
          We couldn't find any courses matching your search. Try another
          keyword or change your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
