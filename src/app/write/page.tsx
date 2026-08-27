import { Suspense } from "react";
import { Editor } from "@/components/Editor";

export const metadata = { title: "Write" };

export default function WritePage() {
  return (
    <Suspense>
      <Editor />
    </Suspense>
  );
}
