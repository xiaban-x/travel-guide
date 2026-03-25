import { Badge } from "@/components/ui/badge";
import { ImageCarousel, SectionTitle } from "./primitives";
import type { TripConfig } from "@/lib/trip-types";

/**
 * HeroSection — 顶部大标题区域
 * 颜色从 config.heroGradient（可选）或默认渐变
 */
export function HeroSection({ config }: { config: TripConfig }) {
  const navItems = [
    ...(config.flightRoutes?.length      ? [{ href: "#flights",   label: "机票价格" }] : []),
    ...(config.carRental                  ? [{ href: "#car",       label: "自驾租车" }] : []),
    { href: "#itinerary", label: "行程详情" },
    { href: "#photos",    label: "拍照机位" },
    { href: "#budget",    label: "费用预算" },
  ];

  return (
    <header className="relative overflow-hidden py-20 px-4 text-center">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/30 via-blue-900/20 to-purple-900/30" />
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-6xl mb-4">{config.heroEmoji}</div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
          {config.title}
        </h1>
        <p className="text-slate-300 text-lg mb-6">{config.subtitle}</p>

        <div className="flex flex-wrap justify-center gap-3 mb-4">
          {config.tags.map((tag) => (
            <span key={tag} className="px-4 py-1.5 bg-white/10 rounded-full text-sm backdrop-blur border border-white/10">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {navItems.map((nav) => (
            <a key={nav.href} href={nav.href}
              className="px-3 py-1 text-xs bg-white/5 hover:bg-white/15 border border-white/10 rounded-full transition-colors">
              {nav.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

/**
 * SeasonOverviewSection — 四季概览卡片（首页四季介绍）
 */
export function SeasonOverviewSection({ config }: { config: TripConfig }) {
  const guide = config.seasonalGuide;
  if (!guide || guide.length === 0) return null;

  return (
    <section id="seasons">
      <SectionTitle emoji="🌈" title="四季旅游攻略" subtitle="每个季节，截然不同的风景" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guide.map((s) => (
          <div key={s.season} className="rounded-2xl overflow-hidden bg-slate-800/60 border border-white/10 backdrop-blur">
            <div className={`bg-gradient-to-r ${s.color} p-5`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{s.emoji}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{s.season}</h3>
                    <p className="text-white/80 text-sm">{s.months}</p>
                  </div>
                </div>
                <div className="text-right text-white/70 text-xs leading-relaxed">
                  {s.weather.split("，").map((w, i) => <div key={i}>{i === 0 ? `🌡 ${w}` : w}</div>)}
                </div>
              </div>
            </div>

            {s.images && s.images.length > 0 && (
              <div className="px-4 pt-4">
                <ImageCarousel
                  images={s.images.map(img => typeof img === "string" ? img : img.src)}
                  alt={`${s.season}风景`}
                />
              </div>
            )}

            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">季节亮点</p>
                <ul className="space-y-1">
                  {s.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="text-green-400 mt-0.5">✓</span>{h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.mustSee.map((m) => (
                  <Badge key={m} variant="outline" className="text-xs border-white/20 text-slate-300">{m}</Badge>
                ))}
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 text-xs text-amber-300">
                💡 {s.tips}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
