"use client";
import type { TripConfig } from "@/lib/trip-types";

/**
 * SeasonSwitcher — 通用季节切换 Tab 条
 * 颜色从 season.gradientFrom / gradientTo 驱动，无硬编码
 */
export function SeasonSwitcher({
  seasons,
  active,
  onChange,
}: {
  seasons: TripConfig["seasons"];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-none">
      {seasons.map((s) => (
        <button
          key={s.id}
          onClick={() => onChange(s.id)}
          className={[
            "flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all",
            active === s.id
              ? `bg-gradient-to-r ${s.gradientFrom} ${s.gradientTo} border-transparent shadow-md text-white`
              : "bg-slate-800/60 border-white/10 hover:border-white/30 text-slate-300",
          ].join(" ")}
        >
          <span>{s.emoji}</span>
          <span>{s.name}</span>
          <span className={`text-xs ${active === s.id ? "text-white/70" : "text-slate-500"}`}>
            {s.months.split(/[~～]/)[0].trim()}
          </span>
        </button>
      ))}
    </div>
  );
}

/**
 * SeasonTagline — 当前季节的渐变横幅
 */
export function SeasonTagline({ season }: { season: TripConfig["seasons"][number] }) {
  return (
    <div className={`bg-gradient-to-r ${season.gradientFrom} ${season.gradientTo} rounded-xl px-5 py-3 mb-6 flex items-center gap-3`}>
      <span className="text-3xl">{season.emoji}</span>
      <div>
        <div className="font-bold text-white">{season.tagline}</div>
        <div className="text-white/60 text-xs mt-0.5">最适合：{season.bestFor}</div>
      </div>
    </div>
  );
}
