
import { Suspense } from "react";
import LearningRoute from "./LearningRoute";

export default function LearningPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 text-sm font-semibold text-slate-600">
              Loading your learning workspace...
            </p>
          </div>
        </div>
      }
    >
      <LearningRoute params={params} />
    </Suspense>
  );
}
