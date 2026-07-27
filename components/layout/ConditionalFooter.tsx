"use client";
import { usePathname } from "next/navigation";
import SiteFooter from "./SiteFooter";

const HIDDEN_ON: string[] = [];

export default function ConditionalFooter() {
  const pathname = usePathname();
  if (HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;
  return <SiteFooter />;
}
