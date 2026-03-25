"use client";
import { Badge } from "@/components/ui/badge";
import { ImageCarousel, SectionTitle, PlatformBadge } from "./primitives";
import { SeasonSwitcher } from "./SeasonSwitcher";
import type { TripConfig } from "@/lib/trip-types";

/**
 * PhotoSpotsSection — 拍照机位板块
 * 与行程共享 activeSeason state
 */
export function PhotoSpotsSection({
  config,
  activeSeason,
  onSeasonChange,
}: {
  config: TripConfig;
  activeSeason: string;
  onSeasonChange: (id: string) => void;
}) {
  const season = config.seasons.find((s) => s.id === activeSeason) ?? config.seasons[0];
  const spots  = season.photoSpots ?? [];

  return (
    <section id="photos">
      <SectionTitle
        emoji="📸"
        title="拍照机位攻略"
        subtitle="按季节筛选 · 含最佳时间 + 穿搭建议 · 来源可溯"
      />

      <SeasonSwitcher seasons={config.seasons} active={activeSeason} onChange={onSeasonChange} />

      {spots.length === 0 ? (
        <div className="text-center text-slate-500 py-16">暂无该季节机位数据</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {spots.map((spot) => {
            // 统一处理 images：string[] | SpotImage[]
            const imgSrcs = spot.images.map((img) =>
              typeof img === "string" ? img : img.src
            );
            const firstImg = spot.images[0];
            const platform = typeof firstImg === "object" ? firstImg.platform : undefined;
            const postUrl  = typeof firstImg === "object" ? firstImg.postUrl  : (spot as any).postUrl;

            return (
              <div key={spot.name}
                className="bg-slate-800/60 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all hover:scale-[1.01]">

                <div className="relative">
                  {imgSrcs.length > 0 ? (
                    <ImageCarousel images={imgSrcs} alt={spot.name} />
                  ) : (
                    <div className="h-40 bg-slate-700/40 flex items-center justify-center text-slate-500 text-sm">
                      暂无图片
                    </div>
                  )}
                  {/* tag 右上 */}
                  <div className="absolute top-3 right-3 z-10">
                    <Badge className="text-xs bg-black/50 text-white border-0 backdrop-blur">{spot.tag}</Badge>
                  </div>
                  {/* 来源左下 */}
                  <div className="absolute bottom-3 left-3 z-10">
                    <PlatformBadge
                      platform={(spot as any).platform ?? platform}
                      postUrl={postUrl}
                    />
                  </div>
                </div>

                <div className="p-4">
                  <div className="font-bold text-sm mb-1">{spot.name}</div>
                  <div className="flex items-center gap-1 text-xs text-cyan-400 mb-2">
                    <span>⏰</span><span>{spot.time}</span>
                  </div>
                  <p className="text-slate-400 text-xs mb-3 leading-relaxed">{spot.desc}</p>
                  {spot.outfit && (
                    <div className="flex items-center gap-1 text-xs text-purple-300">
                      <span>👗</span><span>{spot.outfit}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
