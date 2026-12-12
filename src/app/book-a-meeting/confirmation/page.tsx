import { Suspense } from "react";
import { MeetingConfirmation } from "./MeetingConfirmation";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Meeting Request | CHAJEE", description: "Your CHAJEE strategy call request.", path: "/book-a-meeting/confirmation/", noindex: true });

export default function Page() {
  return (
    <section className="grid min-h-[70vh] place-items-center py-20">
      <div className="container-x max-w-2xl">
        <Suspense fallback={null}>
          <MeetingConfirmation />
        </Suspense>
      </div>
    </section>
  );
}
