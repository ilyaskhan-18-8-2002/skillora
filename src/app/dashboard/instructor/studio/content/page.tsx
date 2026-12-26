import { Suspense } from "react";
import ContentBuilder from "./ContentBuilder";

export default function CourseContentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb]">
          Loading Content Builder...
        </div>
      }
    >
      <ContentBuilder />
    </Suspense>
  );
}