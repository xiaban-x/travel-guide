"use client";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionTitle } from "./primitives";
import { SeasonSwitcher, SeasonTagline } from "./SeasonSwitcher";
import type { TripConfig } from "@/lib/trip-types";

/**
 * ItinerarySection — 行程板块
 * - 顶部季节切换（与 PhotoSpotsSection 共享 activeSeason state，由父组件传入）
 * - Day Tab 切换
 * - 时间轴 + 美食卡片
 */
export function ItinerarySection({
  config,
  activeSeason,
  onSeasonChange,
}: {
  config: TripConfig;
  activeSeason: string;
  onSeasonChange: (id: string) => void;
}) {
  const season = config.seasons.find((s) => s.id === activeSeason) ?? config.seasons[0];

  return (
    <section id="itinerary">
      <SectionTitle
        emoji="🗺️"
        title={`${config.durationDays}天行程（精确到小时）`}
        subtitle="根据季节自动切换路线，含驾车信息和当日美食"
      />

      <SeasonSwitcher seasons={config.seasons} active={activeSeason} onChange={onSeasonChange} />
      <SeasonTagline season={season} />

      <Tabs defaultValue="1" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1 bg-slate-800/60 p-1 mb-6">
          {season.itinerary.map((d) => (
            <TabsTrigger key={d.day} value={String(d.day)} className="data-[state=active]:bg-white/20 text-white">
              Day {d.day} · {d.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {season.itinerary.map((d) => (
          <TabsContent key={d.day} value={String(d.day)}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* 时间轴 */}
              <Card className="bg-slate-800/60 border-white/10 text-white">
                <CardHeader>
                  <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${d.color} rounded-full px-4 py-1.5 w-fit`}>
                    <span className="font-bold text-sm">Day {d.day}</span>
                    <span className="text-white/80 text-sm">· {d.subtitle}</span>
                  </div>
                  {d.driveInfo && (
                    <div className="flex items-start gap-2 text-xs text-slate-400 bg-slate-700/30 rounded-lg px-3 py-2 mt-2">
                      <span>🚗</span><span>{d.driveInfo}</span>
                    </div>
                  )}
                  {d.warning && (
                    <div className="flex items-start gap-2 text-xs text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 mt-2">
                      <span>⚠️</span><span>{d.warning}</span>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {d.schedule.map((s, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-16 text-right shrink-0">
                          <span className="text-cyan-400 text-xs font-mono font-bold">{s.time}</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full mt-1.5 shrink-0" />
                          {i < d.schedule.length - 1 && <div className="w-0.5 flex-1 bg-slate-600 mt-1" />}
                        </div>
                        <div className="pb-3 flex-1">
                          <div className="text-sm text-slate-300">{s.activity}</div>
                          {s.photo && (
                            <div className="mt-1 text-xs text-yellow-400/80 bg-yellow-900/20 rounded px-2 py-1">{s.photo}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 美食 + 今日机位 */}
              <Card className="bg-slate-800/60 border-white/10 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <span>🍜</span> 今日美食推荐
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {d.foods.map((f, i) => (
                    <div key={i} className="bg-slate-700/40 rounded-xl p-3">
                      {typeof f === "string" ? (
                        <div className="text-sm text-slate-300">{f}</div>
                      ) : (
                        <>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-sm">{f.name}</span>
                            {f.price && <span className="text-yellow-400 text-xs font-bold">{f.price}</span>}
                          </div>
                          {(f.shop || f.desc) && (
                            <div className="text-xs text-slate-400">
                              {f.shop && <span>{f.shop}</span>}
                              {f.shop && f.desc && <span> · </span>}
                              {f.desc && <span>{f.desc}</span>}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}

                  {/* 今日机位预览 */}
                  {d.photoSpots && d.photoSpots.length > 0 && (
                    <div className="mt-2 pt-3 border-t border-white/10">
                      <div className="text-xs text-yellow-400 font-bold mb-2">📸 今日拍摄机位</div>
                      {d.photoSpots.map((ps, i) => (
                        <div key={i} className="text-xs text-slate-400 py-1.5 border-b border-white/5 last:border-0">
                          <div className="font-medium text-slate-300">{ps.name}</div>
                          <div className="mt-0.5 text-slate-500">⏰ {(ps as any).bestTime ?? ps.time} · 💡 {((ps as any).tip ?? ps.desc ?? "").slice(0, 40)}…</div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
