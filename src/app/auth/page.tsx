
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  BookOpen,
  Users,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

const authSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Please enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must contain at least 8 characters."),
});

type AuthFormData = z.infer<typeof authSchema>;

export default function AuthPage() {
  // Hooks must be inside the component
  const router = useRouter();
  const supabase = createClient();

  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<"learner" | "instructor">("learner");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  // Supabase login and signup
  async function onSubmit(data: AuthFormData) {
    setMessage("");

    try {
      if (!isLogin && !data.name?.trim()) {
        setMessage("Please enter your full name.");
        return;
      }

      if (isLogin) {
        // LOGIN
        const { data: authData, error } =
          await supabase.auth.signInWithPassword({
            email: data.email,
            password: data.password,
          });

        if (error) throw error;

        if (!authData.user) {
          throw new Error("Unable to retrieve your account.");
        }

        // Get user role from profiles table
        const { data: profile, error: profileError } =
          await supabase
            .from("profiles")
            .select("role")
            .eq("id", authData.user.id)
            .single();

        if (profileError) throw profileError;

        setMessage("Login successful! Redirecting...");

        if (profile.role === "instructor") {
          router.push("/dashboard/instructor");
        } else {
          router.push("/dashboard/learner");
        }

        router.refresh();
      } else {
        // SIGNUP
        const { data: authData, error } =
          await supabase.auth.signUp({
            email: data.email,
            password: data.password,
            options: {
              data: {
                full_name: data.name?.trim(),
                role: role,
              },
            },
          });

        if (error) throw error;

        // Email confirmation may be required
        if (!authData.session) {
          setMessage(
            "Account created successfully! Please check your email and confirm your account before logging in."
          );
          return;
        }

        setMessage("Account created successfully! Redirecting...");

        if (role === "instructor") {
          router.push("/dashboard/instructor");
        } else {
          router.push("/dashboard/learner");
        }

        router.refresh();
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      setMessage(errorMessage);
    }
  }

  function switchMode() {
    setIsLogin(!isLogin);
    setMessage("");
    reset();
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left side - Branding */}
        <section className="relative hidden overflow-hidden bg-[#08152F] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
          <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

          <Link href="/" className="relative z-10 flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2.5">
              <GraduationCap size={27} />
            </div>
            <span className="text-2xl font-black">
              Skillora<span className="text-blue-400">.</span>
            </span>
          </Link>

          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <Sparkles size={16} />
              Your future starts here
            </span>

            <h1 className="mt-8 text-5xl leading-tight font-black xl:text-6xl">
              Invest in yourself.
              <span className="mt-2 block text-blue-400">
                Grow without limits.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-slate-300">
              Discover expert-led courses, develop valuable skills and turn
              your ambitions into achievements.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <BookOpen size={25} className="text-blue-400" />
                <p className="mt-4 text-2xl font-black">500+</p>
                <p className="mt-1 text-sm text-slate-400">
                  Learning opportunities
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Users size={25} className="text-blue-400" />
                <p className="mt-4 text-2xl font-black">10K+</p>
                <p className="mt-1 text-sm text-slate-400">
                  Learning community
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-slate-400">
            <ShieldCheck size={19} className="text-blue-400" />
            Learn, grow and build your future with confidence.
          </div>
        </section>

        {/* Right side - Authentication */}
        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <Link
              href="/"
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 lg:hidden"
            >
              <ArrowLeft size={17} />
              Back to home
            </Link>

            <Link
              href="/"
              className="mb-10 hidden items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 lg:inline-flex"
            >
              <ArrowLeft size={17} />
              Back to Skillora
            </Link>

            <div className="mb-8">
              <div className="mb-5 inline-flex rounded-2xl bg-blue-50 p-3 text-blue-600">
                <GraduationCap size={30} />
              </div>

              <h2 className="text-3xl font-black tracking-tight text-slate-900">
                {isLogin ? "Welcome back!" : "Create your account"}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {isLogin
                  ? "Enter your details to access your Skillora account."
                  : "Join Skillora and start your learning journey today."}
              </p>
            </div>

            {/* Login / Signup switch */}
            <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setIsLogin(true);
                  setMessage("");
                  reset();
                }}
                className={`rounded-lg py-3 text-sm font-bold transition ${
                  isLogin
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Log in
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsLogin(false);
                  setMessage("");
                  reset();
                }}
                className={`rounded-lg py-3 text-sm font-bold transition ${
                  !isLogin
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Sign up
              </button>
            </div>

            {/* Role selection */}
            {!isLogin && (
              <div className="mt-7">
                <label className="mb-3 block text-sm font-bold text-slate-700">
                  I want to join as
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("learner")}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                      role === "learner"
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/10"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <BookOpen
                      size={22}
                      className={
                        role === "learner"
                          ? "text-blue-600"
                          : "text-slate-400"
                      }
                    />
                    <span>
                      <span className="block text-sm font-bold text-slate-800">
                        Learner
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        Learn skills
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("instructor")}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                      role === "instructor"
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/10"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <GraduationCap
                      size={22}
                      className={
                        role === "instructor"
                          ? "text-blue-600"
                          : "text-slate-400"
                      }
                    />
                    <span>
                      <span className="block text-sm font-bold text-slate-800">
                        Instructor
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        Teach courses
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Authentication form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-7 space-y-5"
            >
              {!isLogin && (
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    {...register("name")}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
                {errors.email && (
                  <p className="mt-2 text-xs font-medium text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-bold text-slate-700"
                  >
                    Password
                  </label>

                  {isLogin && (
                    <button
                      type="button"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700"
                      onClick={() =>
                        setMessage(
                          "Password recovery will be configured in a later step."
                        )
                      }
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    {...register("password")}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-xs font-medium text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {!isLogin && (
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <p className="text-xs leading-5 text-slate-500">
                    By creating an account, you agree to Skillora's Terms of
                    Service and Privacy Policy.
                  </p>
                </div>
              )}

              {message && (
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-700">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Please wait..."
                  : isLogin
                    ? "Log in to Skillora"
                    : "Create my account"}
                <ArrowRight size={18} />
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              {isLogin ? "New to Skillora?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={switchMode}
                className="font-bold text-blue-600 hover:text-blue-700"
              >
                {isLogin ? "Create an account" : "Log in"}
              </button>
            </p>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} />
              Your learning journey starts with Skillora.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
