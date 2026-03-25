"use client";
import { useState } from "react";

/**
 * ImageCarousel — 通用图片轮播
 * 支持指示点 + 左右箭头
 */
export function ImageCarousel({ images, alt }: { images: string[]; alt: string }) {
  const [cur, setCur] = useState(0);
  if (!images || images.length === 0) return null;
  return (
    <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: "16/9" }}>
      <img
        src={images[cur]}
        alt={alt}
        className="w-full h-full object-cover transition-opacity duration-300"
        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
      />
      {images.length > 1 && (
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
          {images.map((_, i) => (
            <button key={i} onClick={() => setCur(i)}
              className={`h-1.5 rounded-full transition-all ${i === cur ? "bg-white w-3" : "bg-white/50 w-1.5"}`} />
          ))}
        </div>
      )}
      {images.length > 1 && (
        <>
          <button onClick={() => setCur((cur - 1 + images.length) % images.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-black/40 hover:bg-black/70 rounded-full flex items-center justify-center text-white text-xs transition-colors">‹</button>
          <button onClick={() => setCur((cur + 1) % images.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-black/40 hover:bg-black/70 rounded-full flex items-center justify-center text-white text-xs transition-colors">›</button>
        </>
      )}
    </div>
  );
}

/**
 * SectionTitle — 带 emoji + 副标题 + 分隔线的板块标题
 */
export function SectionTitle({ emoji, title, subtitle }: { emoji: string; title: string; subtitle: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold flex items-center gap-3 mb-2">
        <span>{emoji}</span>
        <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">{title}</span>
      </h2>
      <p className="text-slate-400 ml-11">{subtitle}</p>
      <div className="mt-4 h-px bg-white/10" />
    </div>
  );
}

/**
 * PlatformBadge — 小红书/抖音来源角标
 */
export function PlatformBadge({ platform, postUrl }: { platform?: string; postUrl?: string }) {
  if (!platform) return null;
  const map: Record<string, { icon: string; label: string; cls: string }> = {
    xiaohongshu: { icon: "📕", label: "小红书", cls: "bg-red-900/50 text-red-300 hover:bg-red-800/70" },
    douyin:      { icon: "🎵", label: "抖音",   cls: "bg-slate-700/70 text-white hover:bg-slate-600" },
    weibo:       { icon: "🔴", label: "微博",   cls: "bg-orange-900/50 text-orange-300 hover:bg-orange-800/70" },
    manual:      { icon: "📷", label: "自拍",   cls: "bg-slate-700/50 text-slate-300" },
  };
  const info = map[platform];
  if (!info) return null;
  return (
    <a href={postUrl || "#"} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full transition-colors cursor-pointer ${info.cls}`}>
      <span>{info.icon}</span><span>{info.label}</span>
      {postUrl && <span className="opacity-50">↗</span>}
    </a>
  );
}
