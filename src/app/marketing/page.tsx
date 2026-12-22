
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  MonitorPlay,
  Palette,
  Play,
  Rocket,
  ShieldCheck,
  Star,
  Users,
  BriefcaseBusiness,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const categories = [
  { name: "Development", courses: "120+ courses", icon: Code2, color: "bg-blue-50 text-blue-600" },
  { name: "Design", courses: "85+ courses", icon: Palette, color: "bg-purple-50 text-purple-600" },
  { name: "Data Science", courses: "60+ courses", icon: Database, color: "bg-emerald-50 text-emerald-600" },
  { name: "Business", courses: "95+ courses", icon: BriefcaseBusiness, color: "bg-orange-50 text-orange-600" },
];

const courses = [
  {
    title: "Complete Full-Stack Web Development",
    instructor: "Alex Morgan",
    category: "Development",
    level: "Beginner",
    rating: "4.9",
    students: "2.4k",
    price: "$49.99",
    oldPrice: "$89.99",
    icon: Code2,
    theme: "from-blue-600 to-indigo-700",
    tag: "Bestseller",
  },
  {
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Johnson",
    category: "Design",
    level: "Intermediate",
    rating: "4.8",
    students: "1.8k",
    price: "$39.99",
    oldPrice: "$69.99",
    icon: Palette,
    theme: "from-fuchsia-500 to-purple-700",
    tag: "Popular",
  },
  {
    title: "Python & Data Science Bootcamp",
    instructor: "David Wilson",
    category: "Data Science",
    level: "Beginner",
    rating: "4.9",
    students: "3.1k",
    price: "$54.99",
    oldPrice: "$99.99",
    icon: Database,
    theme: "from-emerald-500 to-teal-700",
    tag: "Top Rated",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative bg-[#08152F] text-white">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <BrainCircuit size={17} />
              Your future starts with learning
            </div>

            <h1 className="mt-8 max-w-2xl text-5xl leading-[1.12] font-black tracking-tight md:text-7xl">
              Learn Skills.
              <br />
              Build Your
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Future.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Unlock your potential with expert-led courses, practical projects
              and a learning experience designed to help you grow.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold shadow-xl shadow-blue-950/40 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore Courses <ArrowRight size={19} />
              </Link>
              <Link
                href="/auth"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold transition hover:bg-white/10"
              >
                Start Teaching
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                Learn at your pace
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                Expert instructors
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-white p-6 text-slate-900 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Your learning dashboard</p>
                    <h2 className="mt-1 text-2xl font-black">Keep Growing</h2>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <GraduationCap size={28} />
                  </div>
                </div>

                <div className="mt-7 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                      FEATURED LEARNING
                    </span>
                    <Play size={20} />
                  </div>
                  <h3 className="mt-8 text-2xl font-black">
                    Master the Art of Web Development
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Turn your ideas into real-world digital experiences.
                  </p>
                  <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full w-2/3 rounded-full bg-white" />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-blue-100">
                    <span>Learning journey</span>
                    <span>Getting started</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <BookOpen className="text-blue-600" size={24} />
                    <p className="mt-3 text-xl font-black">500+</p>
                    <p className="text-xs text-slate-500">Learning resources</p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <Users className="text-purple-600" size={24} />
                    <p className="mt-3 text-xl font-black">10k+</p>
                    <p className="text-xs text-slate-500">Learning community</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-slate-900 shadow-xl sm:flex">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-sm font-black">Grow Every Day</p>
                <p className="text-xs text-slate-500">One lesson at a time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 text-center md:grid-cols-4">
          {[
            ["10K+", "Active learners"],
            ["500+", "Expert courses"],
            ["100+", "Instructors"],
            ["95%", "Learner satisfaction"],
          ].map(([number, label]) => (
            <div key={label}>
              <p className="text-3xl font-black text-slate-900">{number}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-extrabold tracking-[0.2em] text-blue-600">
              EXPLORE YOUR INTERESTS
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              Discover popular categories
            </h2>
            <p className="mt-3 text-slate-500">
              Find the right learning path for your ambitions.
            </p>
          </div>
          <Link href="/catalog" className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700">
            View all courses <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href="/catalog"
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <div className={`inline-flex rounded-2xl p-4 ${category.color}`}>
                  <Icon size={28} />
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500">{category.courses}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-600">Explore</span>
                  <ArrowRight size={18} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured courses */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-extrabold tracking-[0.2em] text-blue-600">
                HANDPICKED FOR YOU
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                Featured courses
              </h2>
              <p className="mt-3 text-slate-500">
                Start learning with courses designed by passionate experts.
              </p>
            </div>
            <Link href="/catalog" className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700">
              Browse catalog <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <article
                  key={course.title}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-200/70"
                >
                  <div className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${course.theme}`}>
                    <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20" />
                    <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-white/20" />
                    <Icon size={82} strokeWidth={1.2} className="relative text-white/90 transition duration-300 group-hover:scale-110" />
                    <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-slate-800">
                      {course.tag}
                    </span>
                    <span className="absolute bottom-5 right-5 rounded-full bg-black/20 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                      {course.level}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {course.category}
                    </p>
                    <h3 className="mt-3 min-h-14 text-lg leading-7 font-extrabold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-500">
                      By {course.instructor}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-b border-slate-100 pb-5">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <Star size={16} className="fill-amber-400 text-amber-400" />
                        {course.rating}
                        <span className="font-normal text-slate-400">({course.students})</span>
                      </div>
                      <span className="text-xs font-medium text-slate-400">Students</span>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <div>
                        <span className="text-xl font-black text-slate-900">{course.price}</span>
                        <span className="ml-2 text-sm text-slate-400 line-through">{course.oldPrice}</span>
                      </div>
                      <Link href="/catalog" className="rounded-lg bg-blue-50 p-2.5 text-blue-600 transition hover:bg-blue-600 hover:text-white" aria-label={`Explore ${course.title}`}>
                        <ArrowUpRight size={20} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Instructor CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#08152F] px-8 py-16 text-white md:px-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-600/30 blur-[90px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-blue-300">
                <Rocket size={18} /> SHARE WHAT YOU KNOW
              </span>
              <h2 className="mt-5 text-3xl leading-tight font-black md:text-5xl">
                Turn your knowledge into an opportunity.
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-slate-300">
                Create engaging courses, share your expertise and help learners
                around the world achieve their goals.
              </p>
              <Link href="/auth" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold transition hover:bg-blue-500">
                Become an Instructor <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [MonitorPlay, "Create courses", "Build structured learning experiences."],
                [Users, "Reach learners", "Share your expertise with a community."],
                [TrendingUp, "Track progress", "Understand your course performance."],
                [ShieldCheck, "Own your content", "Manage your learning materials."],
              ].map(([Icon, title, description]) => {
                const FeatureIcon = Icon as typeof MonitorPlay;
                return (
                  <div key={title as string} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <FeatureIcon size={25} className="text-blue-400" />
                    <h3 className="mt-4 font-bold">{title as string}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{description as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
