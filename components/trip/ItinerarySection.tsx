"use client";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionTitle } from "./primitives";
import { SeasonSwitcher, SeasonTagline } from "./SeasonSwitcher";
import type { TripConfig } from "@/lib/trip-types";

// ─────────────────────────────────────────────
// 从 activity 文字里提取地名
// ─────────────────────────────────────────────
function extractPlace(text: string): string | null {
  const m = text.match(
    /(?:驾车至|前往|抵达|漫步|游览|出发前往|入住|参观|到达|游玩)([^\s，。（(,、\n]{2,14})/
  );
  return m ? m[1].replace(/[（(].*/g, "").trim() : null;
}

// ─────────────────────────────────────────────
// 交通方式选择面板（底部弹出）
// ─────────────────────────────────────────────
type Mode = "driving" | "walking" | "transit";

const MODES: { mode: Mode; icon: string; label: string; amapMode: string }[] = [
  { mode: "driving", icon: "🚗", label: "驾车", amapMode: "0" },
  { mode: "walking", icon: "🚶", label: "步行", amapMode: "3" },
  { mode: "transit", icon: "🚌", label: "公交", amapMode: "1" },
];

function buildAmapUrl(from: string, to: string, mode: Mode) {
  const f = encodeURIComponent(from);
  const t = encodeURIComponent(to);
  const m = MODES.find((x) => x.mode === mode)!.amapMode;
  return `https://uri.amap.com/navigation?from=${f}&to=${t}&mode=${m}&callnative=1&src=travel-guide`;
}

function NavPanel({
  from,
  to,
  onClose,
}: {
  from: string;
  to: string;
  onClose: () => void;
}) {
  const go = (mode: Mode) => {
    window.open(buildAmapUrl(from, to, mode), "_blank");
    onClose();
  };

  return (
    <>
      {/* 遮罩 */}
      <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />
      {/* 面板 */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-white/10 rounded-t-2xl p-5 pb-8 shadow-2xl">
        {/* 路线信息 */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex-1 text-xs text-slate-400 truncate">
            <span className="text-green-400 font-bold">出发</span>
            <span className="mx-1 text-slate-500">·</span>
            <span className="text-white">{from}</span>
          </div>
          <span className="text-slate-500 text-sm">→</span>
          <div className="flex-1 text-xs text-slate-400 truncate text-right">
            <span className="text-white">{to}</span>
            <span className="mx-1 text-slate-500">·</span>
            <span className="text-red-400 font-bold">终点</span>
          </div>
        </div>

        {/* 三种交通方式 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {MODES.map(({ mode, icon, label }) => (
            <button
              key={mode}
              onClick={() => go(mode)}
              className="flex flex-col items-center gap-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 border border-white/10 rounded-xl py-4 transition-colors"
            >
              <span className="text-2xl">{icon}</span>
              <span className="text-sm text-white font-medium">{label}</span>
              <span className="text-[10px] text-slate-500">高德地图</span>
            </button>
          ))}
        </div>

        <button onClick={onClose} className="w-full text-sm text-slate-500 py-2">
          取消
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// 主组件
// ─────────────────────────────────────────────
/**
 * ItinerarySection — 行程板块
 * - 顶部季节切换（与 PhotoSpotsSection 共享 activeSeason state，由父组件传入）
 * - Day Tab 切换
 * - 时间轴 + 美食卡片
 * - 行程节点导航：点击导航按钮弹出交通方式选择（步行/驾车/公交 → 高德地图）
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
  const [navPanel, setNavPanel] = useState<{ from: string; to: string } | null>(null);

  return (
    <section id="itinerary" className="relative">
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
                    <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-700/30 rounded-lg px-3 py-2 mt-2">
                      <span>🚗</span>
                      <span className="flex-1">{d.driveInfo}</span>
                      {(() => {
                        const m = d.driveInfo.match(/([^\s→\-–—至到]{2,10})\s*[→\-–—至到]\s*([^\s（(，。]{2,10})/);
                        return m ? (
                          <button
                            onClick={() => setNavPanel({ from: m[1], to: m[2] })}
                            className="shrink-0 text-[11px] bg-blue-500/20 hover:bg-blue-500/35 border border-blue-400/30 text-blue-300 rounded-full px-2 py-0.5"
                          >
                            🗺 {m[2]}
                          </button>
                        ) : null;
                      })()}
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
                    {(() => {
                      let prevPlace: string | null = null;
                      return d.schedule.map((s, i) => {
                        const dest = extractPlace(s.activity);
                        const canNav = !!(dest && prevPlace && prevPlace !== dest);
                        const from = prevPlace;
                        if (dest) prevPlace = dest;
                        return (
                          <div key={i} className="flex gap-3">
                            <div className="w-16 text-right shrink-0">
                              <span className="text-cyan-400 text-xs font-mono font-bold">{s.time}</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full mt-1.5 shrink-0" />
                              {i < d.schedule.length - 1 && <div className="w-0.5 flex-1 bg-slate-600 mt-1" />}
                            </div>
                            <div className="pb-3 flex-1">
                              <div className="flex items-start gap-2">
                                <span className="text-sm text-slate-300 flex-1">{s.activity}</span>
                                {canNav && (
                                  <button
                                    onClick={() => setNavPanel({ from: from!, to: dest! })}
                                    className="shrink-0 flex items-center gap-0.5 text-[11px] bg-blue-500/20 hover:bg-blue-500/35 active:bg-blue-500/50 border border-blue-400/30 text-blue-300 rounded-full px-2 py-0.5 transition-colors mt-0.5"
                                  >
                                    <span>🗺</span>
                                    <span>导航</span>
                                  </button>
                                )}
                              </div>
                              {s.photo && (
                                <div className="mt-1 text-xs text-yellow-400/80 bg-yellow-900/20 rounded px-2 py-1">{s.photo}</div>
                              )}
                            </div>
                          </div>
                        );
                      });
                    })()}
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

      {/* 导航面板（全局弹出） */}
      {navPanel && (
        <NavPanel
          from={navPanel.from}
          to={navPanel.to}
          onClose={() => setNavPanel(null)}
        />
      )}
    </section>
  );
}
