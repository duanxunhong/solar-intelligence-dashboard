import { Image as ImageIcon, MessageSquare, PencilLine, Video } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { tiktokIdeas } from "@/lib/data";

export default function TikTokPage() {
  return (
    <>
      <PageHeader
        eyebrow="TikTok Opportunities"
        title="Daily TikTok Opportunity Generator"
        description="Ten solar content ideas with hooks, script outlines, image prompts, video prompts, and conversion-focused CTAs."
      />

      <section className="grid gap-4 xl:grid-cols-2">
        {tiktokIdeas.map((idea, index) => (
          <article key={idea.title} className="panel p-4 sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-grid dark:text-solar">
                  Idea {index + 1}
                </p>
                <h2 className="mt-2 text-lg font-semibold">{idea.title}</h2>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-ink text-white dark:bg-solar dark:text-ink">
                <Video size={18} />
              </span>
            </div>

            <div className="mt-4 rounded-lg bg-panel p-3 dark:bg-white/[0.04]">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <MessageSquare size={16} />
                Hook
              </p>
              <p className="muted mt-1">{idea.hook}</p>
            </div>

            <div className="mt-4">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <PencilLine size={16} />
                Script Outline
              </p>
              <ol className="mt-2 grid gap-2 sm:grid-cols-2">
                {idea.outline.map((step, stepIndex) => (
                  <li key={step} className="rounded-lg border border-line p-3 text-sm dark:border-white/10">
                    <span className="mr-2 font-semibold text-grid dark:text-solar">{stepIndex + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-line p-3 dark:border-white/10">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <ImageIcon size={16} />
                  Image Prompt
                </p>
                <p className="muted mt-1">{idea.imagePrompt}</p>
              </div>
              <div className="rounded-lg border border-line p-3 dark:border-white/10">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Video size={16} />
                  Video Prompt
                </p>
                <p className="muted mt-1">{idea.videoPrompt}</p>
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
              CTA: {idea.cta}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
