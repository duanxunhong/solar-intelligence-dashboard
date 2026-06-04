import { ArrowUpRight, MapPin, Radar } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ScorePill } from "@/components/score-pill";
import { alertGroups, countryRanking, dashboardStats, topOpportunities } from "@/lib/data";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Solar Intelligence Dashboard"
        description="Daily market signals for solar marketers tracking content opportunities, buyer urgency, subsidies, outages, storage trends, and competitor movement."
      />

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="panel p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="muted">{stat.label}</p>
                  <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
                </div>
                <span className={`grid size-10 place-items-center rounded-lg ${stat.tone}`}>
                  <Icon size={19} />
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-mint">{stat.change} today</p>
            </div>
          );
        })}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="panel p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Today&apos;s Top Solar Opportunities</h2>
              <p className="muted mt-1">Ranked by urgency, audience intent, and campaign usefulness.</p>
            </div>
            <Radar className="text-grid dark:text-solar" size={22} />
          </div>
          <div className="mt-4 space-y-3">
            {topOpportunities.map((item) => (
              <div key={item.title} className="rounded-lg border border-line p-3 dark:border-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="muted mt-1">{item.signal}</p>
                  </div>
                  <ScorePill score={item.score} />
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin size={15} />
                  {item.market}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-4 sm:p-5">
          <h2 className="text-lg font-semibold">Country Opportunity Ranking</h2>
          <p className="muted mt-1">Best markets for content and sales outreach.</p>
          <div className="mt-4 space-y-4">
            {countryRanking.map((country) => (
              <div key={country.country}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium">{country.country}</span>
                  <span className="font-semibold">{country.score}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-2 rounded-full bg-grid dark:bg-solar" style={{ width: `${country.score}%` }} />
                </div>
                <p className="muted mt-1 text-xs">{country.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {alertGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.title} className="panel p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200">
                  <Icon size={18} />
                </span>
                <h2 className="text-base font-semibold">{group.title}</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <ArrowUpRight className="mt-0.5 shrink-0 text-mint" size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
    </>
  );
}
