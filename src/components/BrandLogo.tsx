import logo from "@/assets/labor-flow-monitor.png.asset.json";
import symbol from "@/assets/labor-flow-symbol.png.asset.json";
import { cn } from "@/lib/utils";

export default function BrandLogo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return <img src={compact ? symbol.url : logo.url} alt="Labor Flow Monitor" className={cn("block object-contain rounded bg-white shrink-0", compact ? "h-9 w-9" : "h-auto w-48 max-w-full", className)} />;
}