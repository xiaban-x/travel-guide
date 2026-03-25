"use client";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionTitle } from "./primitives";
import { SeasonSwitcher, SeasonTagline } from "./SeasonSwitcher";
import type { TripConfig } from "@/lib/trip-types";

// ─────────────────────────────────────────────
// 工具：从 activity 文字里提取地名
// ─────────────────────────────────────────────
function extractPlace(text: string): string | null {
  const m = text.match(
    /(?:驾车至|前往|抵达|漫步|游览|出发前往|入住|参观|到达|游玩|游览)([^\s，。（(,、\n]{2,14})/
  );
  return m ? m[1].replace(/[（(].*/,'').trim() : null;
}

// ─────────────────────────────────────────────
// 交通方式选择面板（弹出层）
// ─────────────────────────────────────────────
type Mode = "driving" | "walking" | "transit";

const MODE_LABELS: Record<Mode, { icon: string; label: string; amap: string }> = {
  driving: { icon: "🚗", label: "驾车",  amap: "0" },
  walking: { icon: "🚶", label: "步行",  amap: "3" },
  transit: { icon: "🚌", label: "公交",  amap: "1" },
};

function buildAmapUrl(from: string, to: string, mode: Mode) {
  const f = encodeURIComponent(from);
  const t = encodeURIComponent(to);
  const m = MODE_LABELS[mode].amap;
  // uri.amap.com 路线规划，支持手机/PC 自动适配
  return `https://uri.amap.com/navigation?from=${f}&to=${t}&mode=${m}&callnative=1&src=travel-guide`;
}

interface NavPanelProps {
  from: string;      // 起点地名
  to: string;        // 终点地名
  onClose: () => void;
}

function NavPanel({ from, to, onClose }: NavPanelProps) {
  const go = (mode: Mode) => {
    window.open(buildAmapUrl(from, to, mode), "_blank");
    onClose();
  };

  return (
    <>
      {/* 遮罩 */}
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={onClose}
      />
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

        {/* 交通方式选择 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {(Object.entries(MODE_LABELS) as [Mode, typeof MODE_LABELS[Mode]][]).map(([mode, info]) => (
            <button
              key={mode}
              onClick={() => go(mode)}
              className="flex flex-col items-center gap-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 border border-white/10 rounded-xl py-4 transition-colors"
            >
              <span className="text-2xl">{info.icon}</span>
              <span className="text-sm text-white font-medium">{info.label}</span>
              <span className="text-[10px] text-slate-500">高德地图</span>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full text-sm text-slate-500 py-2"
        >
          取消
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// 单个时间轴条目
// ─────────────────────────────────────────────
function ScheduleItem({
  item,
  index,
  total,
  prevPlace,
  onNavClick,
}: {
  item: { time: string; activity: string; photo?: string };
  index: number;
  total: number;
  prevPlace: string | null;   // 上一个有地名的节点
  onNavClick: (from: string, to: string) => void;
}) {
  const dest = extractPlace(item.activity);
  const canNav = !!(dest && prevPlace && prevPlace !== dest);

  return (
    <div className="flex gap-3">
      {/* 时间 */}
      <div className="w-14 text-right shrink-0 pt-0.5">
        <span className="text-cyan-400 text-xs font-mono font-bold">{item.time}</span>
      </div>

      {/* 竖线 + 圆点 */}
      <div className="flex flex-col items-center">
        <div className="w-2 h-2 bg-cyan-400 rounded-full mt-1.5 shrink-0" />
        {index < total - 1 && <div className="w-0.5 flex-1 bg-slate-600/60 mt-1 min-h-[16px]" />}
      </div>

      {/* 内容 */}
      <div className="pb-4 flex-1 min-w-0">
        <div className="flex items-start gap-2">
          <span className="text-sm text-slate-300 flex-1 leading-snug">{item.activity}</span>
          {canNav && (
            <button
              onClick={() => onNavClick(prevPlace!, dest!)}
              className="shrink-0 flex items-center gap-0.5 text-[11px] bg-blue-500/20 hover:bg-blue-500/35 active:bg-blue-500/50 border border-blue-400/30 text-blue-300 rounded-full px-2 py-0.5 transition-colors mt-0.5"
            >
              <span>🗺</span>
              <span>导航</span>
            </button>
          )}
        </div>
        {item.photo && (
          <div className="mt-1.5 text-xs text-yellow-400/80 bg-yellow-900/20 rounded-lg px-2 py-1 leading-snug">
            {item.photo}
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 主组件
// ─────────────────────────────────────────────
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

  // 当前弹出的导航面板
  const [navPanel, setNavPanel] = useState<{ from: string; to: string } | null>(null);

  return (
    <section id="itinerary" className="relative">
      <SectionTitle
        emoji="🗺️"
        title={`${config.durationDays}天行程（精确到小时）`}
        subtitle="点击导航按钮，选择步行 / 驾车 / 公交，直接跳转高德地图"
      />

      <SeasonSwitcher seasons={config.seasons} active={activeSeason} onChange={onSeasonChange} />
      <SeasonTagline season={season} />

      <Tabs defaultValue="1" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1 bg-slate-800/60 p-1 mb-6">
          {season.itinerary.map((d) => (
            <TabsTrigger
              key={d.day}
              value={String(d.day)}
              className="data-[state=active]:bg-white/20 text-white"
            >
              Day {d.day} · {d.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {season.itinerary.map((d) => (
          <TabsContent key={d.day} value={String(d.day)}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* ── 时间轴 ── */}
              <Card className="bg-slate-800/60 border-white/10 text-white">
                <CardHeader>
                  <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${d.color} rounded-full px-4 py-1.5 w-fit`}>
                    <span className="font-bold text-sm">Day {d.day}</span>
                    <span className="text-white/80 text-sm">· {d.subtitle}</span>
                  </div>

                  {/* 驾车总览 */}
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
                  {/* 逐条渲染，追踪上一个有地名的节点作为起点 */}
                  <div className="space-y-0">
                    {(() => {
                      let prevPlace: string | null = null;
                      return d.schedule.map((s, i) => {
                        const dest = extractPlace(s.activity);
                        const item = (
                          <ScheduleItem
                            key={i}
                            item={s}
                            index={i}
                            total={d.schedule.length}
                            prevPlace={prevPlace}
                            onNavClick={(from, to) => setNavPanel({ from, to })}
                          />
                        );
                        if (dest) prevPlace = dest;
                        return item;
                      });
                    })()}
                  </div>
                </CardContent>
              </Card>

              {/* ── 美食 + 机位 ── */}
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
                          <div className="mt-0.5 text-slate-500">
                            ⏰ {(ps as any).bestTime ?? ps.time} · 💡 {((ps as any).tip ?? ps.desc ?? "").slice(0, 40)}…
                          </div>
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

      {/* 导航面板（全局弹出，不受 Tab 限制） */}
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
