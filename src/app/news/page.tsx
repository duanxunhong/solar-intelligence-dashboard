import { Filter } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ScorePill } from "@/components/score-pill";
import { newsCategories } from "@/lib/data";
import { getNewsArticles } from "@/lib/integrations";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const { provider, articles } = await getNewsArticles();

  return (
    <>
      <PageHeader
        eyebrow="News Center"
        title="News Center"
        description="Curated solar, storage, electricity price, blackout, and incentive updates with AI summaries and opportunity scoring."
      />

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {newsCategories.map((category) => (
          <button
            key={category}
            className="focus-ring shrink-0 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium dark:border-white/10 dark:bg-white/[0.04]"
          >
            {category}
          </button>
        ))}
      </div>

      <section className="panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-line p-4 dark:border-white/10">
          <div>
            <h2 className="text-lg font-semibold">Latest Intelligence</h2>
            <p className="muted mt-1">Current provider: {provider}. Live sources are used when configured.</p>
          </div>
          <Filter className="text-slate-500" size={20} />
        </div>

        <div className="divide-y divide-line dark:divide-white/10">
          {articles.map((article) => (
            <article key={article.title} className="grid gap-3 p-4 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-300">
                    {article.category}
                  </span>
                  <span className="muted text-xs">{article.source}</span>
                  <span className="muted text-xs">{article.date}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold">{article.title}</h3>
                <p className="muted mt-2 max-w-4xl">{article.summary}</p>
                {article.url ? (
                  <a className="mt-2 inline-flex text-sm font-medium text-grid dark:text-solar" href={article.url}>
                    Open source
                  </a>
                ) : null}
              </div>
              <div className="flex items-start justify-between gap-3 lg:min-w-28 lg:justify-end">
                <span className="muted text-xs">Opportunity</span>
                <ScorePill score={article.score} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
