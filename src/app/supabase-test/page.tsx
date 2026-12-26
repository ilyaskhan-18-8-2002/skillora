
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function SupabaseTestPage() {
  const [status, setStatus] = useState("Checking connection...");
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function testConnection() {
      try {
        const supabase = createClient();

        const { error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        setSuccess(true);
        setStatus("Supabase client initialized successfully!");
      } catch (error) {
        console.error("Supabase connection error:", error);
        setSuccess(false);
        setStatus(
          error instanceof Error
            ? error.message
            : "Unable to initialize Supabase."
        );
      } finally {
        setLoading(false);
      }
    }

    testConnection();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <span className="text-2xl font-extrabold">S</span>
        </div>

        <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
          Skillora Database Test
        </h1>

        <div className="mt-6 flex justify-center">
          {loading ? (
            <Loader2 className="animate-spin text-blue-600" size={36} />
          ) : success ? (
            <CheckCircle2 className="text-green-600" size={40} />
          ) : (
            <XCircle className="text-red-600" size={40} />
          )}
        </div>

        <p className="mt-4 text-sm font-semibold text-slate-700">
          {status}
        </p>

        <p className="mt-4 text-xs text-slate-500">
          This test checks client initialization and local session access.
          It does not yet verify database queries or authentication.
        </p>
      </div>
    </main>
  );
}
