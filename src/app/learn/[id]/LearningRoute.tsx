

import LearningContent from "./LearningContent";

export default async function LearningRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <LearningContent courseId={id} />;
}
