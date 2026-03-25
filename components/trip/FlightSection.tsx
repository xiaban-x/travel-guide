import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionTitle } from "./primitives";
import type { TripConfig } from "@/lib/trip-types";

/**
 * FlightSection — 机票价格板块
 * 含四季价格卡片 + 节假日实时价格表（若有）
 */
export function FlightSection({ config }: { config: TripConfig }) {
  const { flightRoutes, holidayFlightPrices } = config;

  return (
    <section id="flights">
      <SectionTitle
        emoji="✈️"
        title="机票价格参考"
        subtitle={`出发城市 → ${config.destination}，四季价格对比`}
      />

      {/* 四季价格卡片 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {flightRoutes.map((f) => (
          <Card key={f.from} className="bg-slate-800/60 border-white/10 text-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <span className="text-2xl">✈️</span>
                <div>
                  <div className="font-bold">{f.from} → {config.destination}</div>
                  <div className="text-xs text-slate-400 font-normal mt-0.5">飞行时长 {f.duration}</div>
                </div>
              </CardTitle>
              {f.airlines && <p className="text-xs text-slate-500">{f.airlines}</p>}
            </CardHeader>
            <CardContent className="space-y-2">
              {f.seasons.map((s) => (
                <div key={s.season} className="flex items-center justify-between bg-slate-700/40 rounded-lg px-3 py-2">
                  <div>
                    <span className="text-sm font-medium">{s.season}</span>
                    {s.months && <span className="text-xs text-slate-400 ml-2">{s.months}</span>}
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-cyan-400">{s.price}</div>
                    {s.note && <div className="text-xs text-slate-500 max-w-[120px] text-right">{s.note}</div>}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 节假日实时价格表 */}
      {holidayFlightPrices && (
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-lg font-bold text-white">📊 节假日实时价格</h3>
            <span className="text-xs text-slate-400 bg-slate-700/60 px-2 py-1 rounded-full">
              {holidayFlightPrices.queryDate} 查询 · 携程/去哪儿 · 经济舱最低价
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {Object.entries(holidayFlightPrices.routes).map(([routeName, dates]) => {
              // 按节假日分组
              const holidayGroups: Record<string, [string, { price: string; tip?: string }][]> = {};
              Object.entries(dates as Record<string, { price: string; tip?: string }>).forEach(([k, v]) => {
                const holiday = k.match(/^[\u4e00-\u9fa5]+节/)?.[0] ?? "其他";
                if (!holidayGroups[holiday]) holidayGroups[holiday] = [];
                holidayGroups[holiday].push([k, v]);
              });

              const colorMap: Record<string, string> = {
                "清明节": "text-green-400", "劳动节": "text-yellow-400",
                "端午节": "text-blue-400",  "国庆节": "text-red-400",
                "春节":   "text-pink-400",  "中秋节": "text-orange-400",
              };

              return (
                <Card key={routeName} className="bg-slate-800/60 border-white/10 text-white">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      <span>✈️</span>{routeName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {Object.entries(holidayGroups).map(([hName, entries]) => {
                      const prices = entries.map(([, v]) => parseInt(v.price.replace(/[¥￥,]/g, ""))).filter(n => !isNaN(n));
                      const minPrice = prices.length ? Math.min(...prices) : null;
                      return (
                        <div key={hName} className="bg-slate-700/40 rounded-lg px-3 py-2">
                          <div className={`text-xs font-bold mb-1.5 ${colorMap[hName] ?? "text-slate-300"}`}>{hName}</div>
                          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                            {entries.map(([label, val]) => {
                              const num = parseInt(val.price.replace(/[¥￥,]/g, ""));
                              const cls = isNaN(num) ? "text-slate-400" : num > 1000 ? "text-red-400" : num < 500 ? "text-green-400" : "text-cyan-400";
                              return (
                                <div key={label} className="flex justify-between items-center">
                                  <span className="text-xs text-slate-400 truncate">{label.replace(hName, "").replace(/[()（）]/g, "")}</span>
                                  <span className={`text-xs font-bold ml-1 ${cls}`}>{val.price}</span>
                                </div>
                              );
                            })}
                          </div>
                          {minPrice && (
                            <div className="mt-1.5 text-xs text-slate-500">
                              最低 <span className="text-green-400 font-bold">¥{minPrice}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 mt-3">⚠️ {holidayFlightPrices.note}</p>
        </div>
      )}
    </section>
  );
}
