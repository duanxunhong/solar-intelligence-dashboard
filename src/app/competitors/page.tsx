import { Megaphone, PackageOpen, RadioTower } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { competitors } from "@/lib/data";

export default function CompetitorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Competitor Monitor"
        title="Competitor Monitor"
        description="Track latest news, product launches, and marketing campaigns from leading solar battery and portable power brands."
      />

      <section className="grid gap-4 lg:grid-cols-2">
        {competitors.map((competitor) => (
          <article key={competitor.name} className="panel p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{competitor.name}</h2>
                <p className="muted mt-1">{competitor.focus}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-300">
                Active
              </span>
            </div>

            <div className="mt-4 rounded-lg border border-line p-3 dark:border-white/10">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <RadioTower size={16} />
                Latest News
              </p>
              <p className="muted mt-1">{competitor.latestNews}</p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <PackageOpen size={16} />
                  Product Launches
                </p>
                <ul className="mt-2 space-y-2">
                  {competitor.productLaunches.map((launch) => (
                    <li key={launch} className="rounded-lg bg-panel p-3 text-sm dark:bg-white/[0.04]">
                      {launch}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Megaphone size={16} />
                  Marketing Campaigns
                </p>
                <ul className="mt-2 space-y-2">
                  {competitor.campaigns.map((campaign) => (
                    <li key={campaign} className="rounded-lg bg-panel p-3 text-sm dark:bg-white/[0.04]">
                      {campaign}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
