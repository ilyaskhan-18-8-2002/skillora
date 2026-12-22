
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  Star,
  Play,
  Search,
  Code2,
  Palette,
  BarChart3,
  Sparkles,
  CheckCircle2,
  Globe2,
  Zap,
  Trophy,
  Layers3,
  ChevronRight,
  Brain,
} from "lucide-react";

const courses = [
  {
    title: "Full Stack Web Development",
    instructor: "Alex Morgan",
    category: "Development",
    rating: "4.9",
    students: "2.4k",
    price: "$49",
    icon: Code2,
    gradient: "from-blue-500 to-indigo-600",
    level: "Beginner",
  },
  {
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Johnson",
    category: "Design",
    rating: "4.8",
    students: "1.8k",
    price: "$39",
    icon: Palette,
    gradient: "from-fuchsia-500 to-purple-600",
    level: "Intermediate",
  },
  {
    title: "Data Science with Python",
    instructor: "David Wilson",
    category: "Data Science",
    rating: "4.9",
    students: "3.1k",
    price: "$59",
    icon: BarChart3,
    gradient: "from-emerald-500 to-teal-600",
    level: "Beginner",
  },
];

const categories = [
  { name: "Development", icon: Code2, count: "120+ Courses", color: "bg-blue-50 text-blue-600" },
  { name: "Design", icon: Palette, count: "85+ Courses", color: "bg-purple-50 text-purple-600" },
  { name: "Business", icon: BarChart3, count: "65+ Courses", color: "bg-orange-50 text-orange-600" },
  { name: "Data Science", icon: Brain, count: "90+ Courses", color: "bg-emerald-50 text-emerald-600" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link href="/" className="flex items-center gap-2.5">
            <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 text-white shadow-lg shadow-blue-200">
              <GraduationCap size={25} />
            </div>
            <span className="text-2xl font-black tracking-tight">
              Skillora<span className="text-blue-600">.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-semibold text-slate-600 lg:flex">
            <Link href="/" className="text-blue-600">Home</Link>
            <Link href="/catalog" className="transition hover:text-blue-600">Explore Courses</Link>
            <a href="#categories" className="transition hover:text-blue-600">Categories</a>
            <a href="#instructors" className="transition hover:text-blue-600">Become Instructor</a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/auth" className="hidden px-3 py-2 text-sm font-bold transition hover:text-blue-600 sm:block">
              Log in
            </Link>
            <Link href="/auth" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700">
              Get Started <ArrowRight className="ml-1 inline" size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#08152F]">

        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <Sparkles size={16} />
              The future of online learning
            </div>

            <h1 className="text-5xl leading-[1.12] font-black tracking-tight text-white md:text-7xl">
              Unlock Your
              <br />
              Potential.
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                Learn Without
              </span>
              <br />
              Limits.
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-slate-300">
              Discover world-class courses, learn from industry experts,
              and build the skills that shape your future.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/catalog" className="rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-900/40 transition hover:-translate-y-1 hover:bg-blue-500">
                Explore Courses <ArrowRight className="ml-2 inline" size={19} />
              </Link>

              <Link href="/auth" className="rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10">
                Start Learning
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <h3 className="text-3xl font-black text-white">Expert</h3>
                <p className="mt-1 text-sm text-slate-400">Instructors</p>
              </div>
              <div>
                <h3 className="text-3xl font-black text-white">Flexible</h3>
                <p className="mt-1 text-sm text-slate-400">Learning</p>
              </div>
              <div>
                <h3 className="text-3xl font-black text-white">Practical</h3>
                <p className="mt-1 text-sm text-slate-400">Skills</p>
              </div>
            </div>
          </div>

          {/* HERO DASHBOARD */}
          <div className="relative mx-auto w-full max-w-lg">

            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative rounded-[28px] border border-white/10 bg-white/[0.08] p-4 shadow-2xl backdrop-blur-xl">

              <div className="rounded-2xl bg-white p-6 shadow-xl">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-400">Welcome back!</p>
                    <h3 className="mt-1 text-xl font-black">Your Learning Space</h3>
                  </div>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <GraduationCap size={25} />
                  </div>
                </div>

                <div className="mt-7 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                      FEATURED
                    </span>
                    <Sparkles size={21} />
                  </div>
                  <h3 className="mt-5 text-2xl font-black">
                    Upgrade Your Skills
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Every expert was once a beginner. Start your journey today.
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm font-semibold">Explore your future</span>
                    <div className="rounded-full bg-white p-2 text-blue-600">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <h4 className="font-bold">Explore Categories</h4>
                  <span className="text-xs font-semibold text-blue-600">Discover more</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {categories.slice(0, 4).map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.name} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                        <div className={`rounded-lg p-2 ${item.color}`}>
                          <Icon size={19} />
                        </div>
                        <span className="text-xs font-bold">{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FLOATING CARD */}
              <div className="absolute -bottom-7 -left-7 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-2xl sm:flex">
                <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
                  <Trophy size={25} />
                </div>
                <div>
                  <p className="font-black text-slate-900">Keep Growing!</p>
                  <p className="text-xs text-slate-500">Your next chapter starts here</p>
                </div>
              </div>

              <div className="absolute -right-5 top-24 hidden rounded-xl bg-white p-4 shadow-xl sm:block">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
                    <Star size={19} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900">Learn & Grow</p>
                    <p className="text-xs text-slate-500">One step at a time</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="border-b border-slate-100 bg-white py-9">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-10 px-6 text-sm font-semibold text-slate-500 md:justify-between">
          <div className="flex items-center gap-2"><Globe2 className="text-blue-600" /> Learn from anywhere</div>
          <div className="flex items-center gap-2"><Zap className="text-amber-500" /> Learn at your own pace</div>
          <div className="flex items-center gap-2"><Users className="text-purple-600" /> Learn with experts</div>
          <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" /> Practical knowledge</div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-24">

        <div className="text-center">
          <span className="text-sm font-black tracking-widest text-blue-600">EXPLORE CATEGORIES</span>
          <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
            Find Your Passion
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            Discover a world of knowledge. Choose a field and start building your future.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => {
            const Icon = item.icon;
            return (
              <Link href="/catalog" key={item.name} className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">
                <div className={`mb-6 inline-flex rounded-2xl p-4 ${item.color}`}>
                  <Icon size={29} />
                </div>
                <h3 className="text-xl font-black">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.count}</p>
                <div className="mt-6 flex items-center justify-between text-sm font-bold text-blue-600">
                  Explore <ChevronRight size={19} className="transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* COURSES */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-black tracking-widest text-blue-600">POPULAR COURSES</span>
              <h2 className="mt-4 text-3xl font-black md:text-5xl">
                Learn Something Amazing
              </h2>
              <p className="mt-4 text-slate-500">
                Handpicked learning experiences to help you achieve more.
              </p>
            </div>

            <Link href="/catalog" className="font-bold text-blue-600 transition hover:text-blue-800">
              View All Courses <ArrowRight className="ml-1 inline" size={18} />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <article key={course.title} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

                  <div className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${course.gradient}`}>
                    <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[25px] border-white/10" />
                    <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-white/10" />
                    <Icon size={75} className="relative text-white drop-shadow-lg transition duration-500 group-hover:scale-110" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                      {course.category}
                    </span>
                    <div className="absolute bottom-5 right-5 rounded-full bg-white/20 p-3 text-white backdrop-blur">
                      <Play size={19} fill="currentColor" />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">{course.level}</span>
                      <span className="flex items-center gap-1 font-bold text-amber-500">
                        <Star size={16} fill="currentColor" /> {course.rating}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-black leading-snug transition group-hover:text-blue-600">
                      {course.title}
                    </h3>

                    <p className="mt-3 text-sm text-slate-500">
                      Instructor: {course.instructor}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="flex items-center gap-2 text-sm text-slate-500">
                        <Users size={16} /> {course.students} learners
                      </span>
                      <span className="text-2xl font-black text-blue-600">{course.price}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSTRUCTOR CTA */}
      <section id="instructors" className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-8 py-16 md:px-16">

          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10" />
          <div className="absolute -bottom-40 right-1/3 h-80 w-80 rounded-full bg-purple-400/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">

            <div className="max-w-2xl">
              <span className="text-sm font-black tracking-widest text-blue-200">BECOME AN INSTRUCTOR</span>
              <h2 className="mt-5 text-3xl leading-tight font-black text-white md:text-5xl">
                Your Knowledge Can Change Someone's Future.
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-blue-100">
                Create courses, share your expertise, organize lessons,
                and inspire learners around the world.
              </p>
              <Link href="/auth" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-black text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50">
                Start Teaching <ArrowRight size={19} />
              </Link>
            </div>

            <div className="hidden rounded-3xl border border-white/20 bg-white/10 p-9 text-white backdrop-blur md:block">
              <Layers3 size={55} />
              <h3 className="mt-6 text-2xl font-black">Create. Teach. Inspire.</h3>
              <p className="mt-3 max-w-48 text-sm leading-6 text-blue-100">
                Turn your experience into meaningful learning.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#08152F] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">

          <div className="grid gap-10 md:grid-cols-3">

            <div>
              <Link href="/" className="flex items-center gap-2 text-2xl font-black">
                <GraduationCap size={29} className="text-blue-400" />
                Skillora.
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                Empowering learners and instructors through knowledge,
                creativity, and modern education.
              </p>
            </div>

            <div>
              <h3 className="font-black">Quick Links</h3>
              <div className="mt-5 flex flex-col gap-4 text-sm text-slate-400">
                <Link href="/" className="hover:text-white">Home</Link>
                <Link href="/catalog" className="hover:text-white">Explore Courses</Link>
                <Link href="/auth" className="hover:text-white">Login / Signup</Link>
              </div>
            </div>

            <div>
              <h3 className="font-black">Get Started</h3>
              <p className="mt-5 text-sm leading-7 text-slate-400">
                Start your learning journey or become an instructor and share your knowledge.
              </p>
              <Link href="/auth" className="mt-5 inline-flex items-center gap-2 font-bold text-blue-400 hover:text-blue-300">
                Join Skillora <ArrowRight size={17} />
              </Link>
            </div>

          </div>

          <div className="mt-14 border-t border-white/10 pt-7 text-center text-sm text-slate-500">
            © 2026 Skillora. All rights reserved. Built for learners everywhere.
          </div>
        </div>
      </footer>

    </main>
  );
}
