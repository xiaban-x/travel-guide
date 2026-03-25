"use client";

import { useState } from "react";
import type { TripConfig } from "@/lib/trip-types";
import { HeroSection, SeasonOverviewSection } from "@/components/trip/HeroSection";
import { FlightSection } from "@/components/trip/FlightSection";
import { CarRentalSection, BudgetSection } from "@/components/trip/CarRentalSection";
import { ItinerarySection } from "@/components/trip/ItinerarySection";
import { PhotoSpotsSection } from "@/components/trip/PhotoSpotsSection";

/**
 * TripPage — 通用旅游攻略页面
 * 接收 TripConfig，渲染完整攻略网站
 * 不包含任何城市专属逻辑
 */
export default function TripPage({ config }: { config: TripConfig }) {
  const defaultSeason = config.defaultSeason ?? config.seasons[0]?.id ?? "spring";
  const [activeSeason, setActiveSeason] = useState(defaultSeason);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <HeroSection config={config} />

      <main className="max-w-7xl mx-auto px-4 pb-20 space-y-20">
        {/* 四季概览（可选） */}
        <SeasonOverviewSection config={config} />

        {/* 机票价格 */}
        {config.flightRoutes?.length > 0 && <FlightSection config={config} />}

        {/* 租车（可选） */}
        {config.carRental && <CarRentalSection config={config} />}

        {/* 行程 — 季节联动 */}
        {config.seasons?.length > 0 && (
          <ItinerarySection
            config={config}
            activeSeason={activeSeason}
            onSeasonChange={setActiveSeason}
          />
        )}

        {/* 拍照机位 — 季节联动 */}
        {config.seasons?.length > 0 && (
          <PhotoSpotsSection
            config={config}
            activeSeason={activeSeason}
            onSeasonChange={setActiveSeason}
          />
        )}

        {/* 预算 */}
        <BudgetSection config={config} />
      </main>

      <footer className="text-center py-8 text-slate-600 text-sm border-t border-white/5">
        <p>{config.title} · 数据截至 2026年 · 价格仅供参考，以实时查询为准</p>
        <p className="mt-1 text-slate-700 text-xs">图片来源：小红书 · 携程 · 用户自拍</p>
      </footer>
    </div>
  );
}
