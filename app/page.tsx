import { redirect } from "next/navigation";

/** 根路径重定向到默认城市，可改为攻略列表页 */
export default function RootPage() {
  redirect("/5/yunnan");
}
