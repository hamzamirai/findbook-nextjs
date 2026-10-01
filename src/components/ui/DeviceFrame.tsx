import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// iPhone 17 Pro Max portrait frame is 490×1000. The actual transparent screen
// cutout (measured from alpha channel) sits at x=[25..464] y=[22..977] → 440×956.
// Insets: left/right 5.10%, top 2.20%, bottom 2.30%.
const SCREEN = {
  top: "2.2%",
  left: "5.1%",
  width: "89.8%",
  height: "95.6%",
} as const;

const FRAME_ASPECT = "490 / 1000";

// Radius is scaled to keep visual proportion: at md (256px), 34px ≈ 13.3% of width.
// sm/lg scale to match so the screen rounding stays flush with the device bezel curve.
const FRAME = {
  sm: { width: 200, radius: 26 },
  md: { width: 256, radius: 34 },
  lg: { width: 300, radius: 40 },
} as const;

type Props = {
  size?: keyof typeof FRAME;
  className?: string;
  priority?: boolean;
} & (
  | { screenshot: string; alt: string; children?: never }
  | { screenshot?: never; alt?: string; children: ReactNode }
);

export default function DeviceFrame(props: Props) {
  const { size = "md", className, priority = false } = props;
  const { width: w, radius } = FRAME[size];

  return (
    <div
      className={cn("relative", className)}
      style={{ width: `${w}px`, aspectRatio: FRAME_ASPECT }}
    >
      {/* Screen */}
      <div
        className="absolute overflow-hidden bg-black"
        style={{ ...SCREEN, borderRadius: `${radius}px` }}
      >
        {"screenshot" in props && props.screenshot ? (
          <Image
            src={props.screenshot}
            alt={props.alt ?? ""}
            fill
            sizes={`${w}px`}
            className="object-cover object-top"
            priority={priority}
          />
        ) : (
          props.children
        )}
      </div>

      {/* Frame on top */}
      <Image
        src="/screens/iphone-frame.webp"
        alt=""
        fill
        sizes={`${w}px`}
        priority={priority}
        className="pointer-events-none select-none drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]"
        aria-hidden
      />
    </div>
  );
}
