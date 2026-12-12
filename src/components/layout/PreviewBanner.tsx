import { isPreview } from "@/config/site";

export function PreviewBanner() {
  if (!isPreview) return null;
  return (
    <div className="border-b border-brand/20 bg-brand/[0.07] text-center text-[13px] leading-snug text-brand">
      <p className="container-x py-2">
        Phase 01 review build. Dashed yellow tags mark placeholders and items awaiting approval. They disappear in the public site.
      </p>
    </div>
  );
}
