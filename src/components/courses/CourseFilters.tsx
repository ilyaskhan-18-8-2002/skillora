
import { Search, SlidersHorizontal, X } from "lucide-react";

type CourseFiltersProps = {
  search: string;
  category: string;
  level: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onLevelChange: (value: string) => void;
};

export default function CourseFilters({
  search,
  category,
  level,
  onSearchChange,
  onCategoryChange,
  onLevelChange,
}: CourseFiltersProps) {
  const hasFilters = search || category !== "All" || level !== "All";

  function clearFilters() {
    onSearchChange("");
    onCategoryChange("All");
    onLevelChange("All");
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={19} className="text-blue-600" />
        <h3 className="font-bold text-slate-900">Find your course</h3>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]">
        {/* Search */}
        <div className="relative">
          <Search
            size={19}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search courses, instructors..."
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
          />
        </div>

        {/* Category */}
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          <option value="Development">Development</option>
          <option value="Design">Design</option>
          <option value="Data Science">Data Science</option>
          <option value="Business">Business</option>
        </select>

        {/* Difficulty */}
        <select
          value={level}
          onChange={(event) => onLevelChange(event.target.value)}
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          aria-label="Filter by difficulty"
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        {/* Clear */}
        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasFilters}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <X size={17} />
          Clear
        </button>
      </div>
    </div>
  );
}
