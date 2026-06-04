import { Bell, KeyRound, RefreshCw, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { integrationCards } from "@/lib/data";
import { getIntegrationStatus } from "@/lib/integrations";

export const dynamic = "force-dynamic";

export default function SettingsPage() {
  const statuses = getIntegrationStatus();

  return (
    <>
      <PageHeader
        eyebrow="Settings"
        title="Admin Settings"
        description="Configure data sources, scoring preferences, alert delivery, and future AI generation workflows."
      />

      <section className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="panel p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <KeyRound size={18} />
            Integrations
          </h2>
          <div className="mt-4 grid gap-3">
            {integrationCards.map((card) => {
              const Icon = card.icon;
              const status = statuses.find((item) => item.name === card.name);
              return (
                <div key={card.name} className="rounded-lg border border-line p-3 dark:border-white/10">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 dark:bg-white/10">
                        <Icon size={17} />
                      </span>
                      <div>
                        <p className="font-medium">{card.name}</p>
                        <p className="muted mt-1">{status?.detail ?? card.description}</p>
                      </div>
                    </div>
                    <span
                      className={
                        status?.configured
                          ? "rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
                          : "rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-400/15 dark:text-amber-300"
                      }
                    >
                      {status?.configured ? "Ready" : card.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="panel p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <SlidersHorizontal size={18} />
              Opportunity Scoring
            </h2>
            <div className="mt-4 space-y-4">
              {["Buyer urgency", "Content virality", "Policy relevance", "Competitor activity"].map((label, index) => (
                <label key={label} className="block">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{label}</span>
                    <span className="text-slate-500">{[40, 25, 20, 15][index]}%</span>
                  </div>
                  <input
                    className="mt-2 w-full accent-grid dark:accent-solar"
                    type="range"
                    min="0"
                    max="100"
                    defaultValue={[40, 25, 20, 15][index]}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="panel p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Bell size={18} />
              Alerts
            </h2>
            <div className="mt-4 space-y-3">
              {["Daily market digest", "High-score opportunity alert", "Competitor launch alert", "Subsidy policy alert"].map((label) => (
                <label key={label} className="flex items-center justify-between gap-3 rounded-lg border border-line p-3 dark:border-white/10">
                  <span className="text-sm font-medium">{label}</span>
                  <input type="checkbox" defaultChecked className="size-4 accent-grid dark:accent-solar" />
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="panel mt-5 p-4 sm:p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <RefreshCw size={18} />
          Data Refresh
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {["Every 24 hours", "Top 10 news items", "5 competitor brands"].map((item) => (
            <div key={item} className="rounded-lg bg-panel p-4 text-sm font-medium dark:bg-white/[0.04]">
              {item}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
