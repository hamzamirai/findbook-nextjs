import { cn } from "@/lib/utils";

export default function PhoneFrame({
  children,
  className,
  size = "md",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "sm"
      ? "w-[200px]"
      : size === "lg"
      ? "w-[300px]"
      : "w-[256px]";

  return (
    <div className={cn("relative", dims, className)}>
      {/* Outer body */}
      <div
        className={cn(
          "relative aspect-[9/19.5] rounded-[42px] border-[8px] border-[#1a1a1a] bg-black",
          "shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] ring-1 ring-white/15",
          "overflow-hidden",
        )}
      >
        {/* Dynamic island */}
        <div className="pointer-events-none absolute left-1/2 top-2 z-30 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
        {/* Screen */}
        <div className="absolute inset-0 overflow-hidden rounded-[34px]">{children}</div>
      </div>
    </div>
  );
}
