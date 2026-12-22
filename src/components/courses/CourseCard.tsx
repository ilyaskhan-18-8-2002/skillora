
import Link from "next/link";
import {
  Star,
  Users,
  Clock3,
  ArrowUpRight,
  Code2,
  Palette,
  Database,
  BriefcaseBusiness,
  BookOpen,
} from "lucide-react";

export type Course = {
  id: string;
  title: string;
  instructor: string;
  category: string;
  level: string;
  rating: number;
  students: number;
  duration: string;
  price: number;
  oldPrice: number;
  description: string;
};

type CourseCardProps = {
  course: Course;
};

const categoryStyles: Record<string, string> = {
  Development: "from-blue-600 to-indigo-700",
  Design: "from-fuchsia-500 to-purple-700",
  "Data Science": "from-emerald-500 to-teal-700",
  Business: "from-orange-500 to-rose-600",
};

const categoryIcons: Record<string, typeof Code2> = {
  Development: Code2,
  Design: Palette,
  "Data Science": Database,
  Business: BriefcaseBusiness,
};

export default function CourseCard({ course }: CourseCardProps) {
  const Icon = categoryIcons[course.category] || BookOpen;
  const theme =
    categoryStyles[course.category] || "from-blue-600 to-indigo-700";

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/70">
      <div
        className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${theme}`}
      >
        <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full border border-white/20" />
        <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full border border-white/20" />

        <Icon
          size={75}
          strokeWidth={1.3}
          className="relative text-white/90 transition duration-300 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800">
          {course.level}
        </span>
      </div>

      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
          {course.category}
        </p>

        <h3 className="mt-3 min-h-14 text-lg leading-7 font-extrabold text-slate-900">
          {course.title}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Instructor: {course.instructor}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            <strong className="text-slate-700">{course.rating}</strong>
          </span>

          <span className="flex items-center gap-1.5">
            <Users size={16} />
            {course.students.toLocaleString()}
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 size={16} />
            {course.duration}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
          <div>
            <span className="text-xl font-black text-slate-900">
              ${course.price.toFixed(2)}
            </span>
            <span className="ml-2 text-sm text-slate-400 line-through">
              ${course.oldPrice.toFixed(2)}
            </span>
          </div>

          <Link
            href={`/courses/${course.id}`}
            aria-label={`View ${course.title}`}
            className="rounded-xl bg-blue-50 p-3 text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}
