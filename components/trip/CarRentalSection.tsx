import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionTitle } from "./primitives";
import type { TripConfig } from "@/lib/trip-types";

export function CarRentalSection({ config }: { config: TripConfig }) {
  const car = config.carRental;
  if (!car) return null;
  return (
    <section id="car">
      <SectionTitle emoji="🚗" title="自驾租车指南" subtitle="落地取车，山路强烈推荐SUV，全险必买" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800/60 border-white/10 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><span>🏆</span> 首选车型</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl p-4 mb-4">
              <div className="font-bold text-cyan-400 text-lg">{car.recommended.name}</div>
              <div className="text-slate-300 text-sm mt-1">{car.recommended.models}</div>
              <div className="text-yellow-400 font-bold mt-2">{car.recommended.price5d}</div>
              <div className="text-slate-400 text-xs mt-2">{car.recommended.reason}</div>
            </div>
            <div className="space-y-2">
              {car.platforms.map((p) => (
                <div key={p.name} className="flex items-center justify-between bg-slate-700/40 rounded-lg px-3 py-2">
                  <span className="font-medium text-sm">{p.name}</span>
                  <div className="text-right">
                    <div className="text-yellow-400 text-xs">{"⭐".repeat(p.stars)}</div>
                    {p.note && <div className="text-slate-400 text-xs">{p.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/60 border-white/10 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><span>⚠️</span> 自驾注意事项</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {car.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2 bg-slate-700/30 rounded-lg p-3 text-sm">
                  <span className="text-amber-400 mt-0.5 shrink-0">⚡</span>
                  <span className="text-slate-300">{tip}</span>
                </div>
              ))}
            </div>
            {car.drives && (
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                {car.drives.map((r) => (
                  <div key={r.label} className="bg-slate-700/40 rounded-lg p-2">
                    <div className="text-slate-400">{r.label}</div>
                    <div className="text-cyan-400 font-bold mt-1">约{r.km}<br />约{r.hours}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function BudgetSection({ config }: { config: TripConfig }) {
  const { budget } = config;
  return (
    <section id="budget">
      <SectionTitle emoji="💰" title="费用预算参考" subtitle={`${config.durationDays}天行程，含往返机票`} />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {budget.items.map((b) => (
          <Card key={b.label} className="bg-slate-800/60 border-white/10 text-white text-center">
            <CardContent className="pt-6 pb-4">
              <div className="text-4xl mb-2">{b.icon}</div>
              <div className="text-xs text-slate-400 mb-2">{b.label}</div>
              <div className="text-lg font-bold text-cyan-400">{b.price}</div>
              <div className="text-xs text-slate-500 mt-1">{b.note}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-white/10 rounded-2xl p-6 text-center">
        <div className="text-3xl font-bold text-white mb-1">{budget.summary}</div>
        <div className="text-slate-400 text-sm">{budget.note}</div>
      </div>
      {budget.importantTips && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {budget.importantTips.map((tip) => (
            <div key={tip.title} className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{tip.icon}</span>
                <span className="font-bold text-red-300 text-sm">{tip.title}</span>
              </div>
              <p className="text-slate-400 text-xs">{tip.content}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
