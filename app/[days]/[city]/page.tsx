import { notFound } from "next/navigation";
import TripPage from "@/components/trip/TripPage";
import type { TripConfig } from "@/lib/trip-types";

/**
 * 路由：/[days]/[city]
 * 例：/5/yunnan → 云南五天游
 *     /3/changsha → 长沙三天游
 *
 * 每个城市在 trips/[days]/[city]/config.ts 里定义 TripConfig
 * 动态 import 实现按需加载，新增城市无需改此文件
 */

type Params = { days: string; city: string };

async function loadConfig(days: string, city: string): Promise<TripConfig | null> {
  try {
    const mod = await import(`@/trips/${days}/${city}/config`);
    return (mod.default ?? mod.config) as TripConfig;
  } catch {
    return null;
  }
}

export default async function CityTripPage({ params }: { params: Promise<Params> }) {
  const { days, city } = await params;
  const config = await loadConfig(days, city);
  if (!config) notFound();
  return <TripPage config={config} />;
}

/** 静态生成：列举所有已知路线 */
export async function generateStaticParams(): Promise<Params[]> {
  return [
    { days: "5", city: "yunnan" },
    // 新增城市在这里加一行，如：
    // { days: "3", city: "changsha" },
    // { days: "10", city: "xinjiang" },
  ];
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { days, city } = await params;
  const config = await loadConfig(days, city);
  if (!config) return { title: "Not Found" };
  return {
    title: config.title,
    description: config.subtitle,
  };
}
