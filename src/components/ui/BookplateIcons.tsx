import type { ReactNode, SVGProps } from "react";

export interface BookplateIconProps
  extends Omit<SVGProps<SVGSVGElement>, "aria-hidden" | "role"> {
  size?: number;
  label?: string;
  decorative?: boolean;
}

type IconFrameProps = BookplateIconProps & { children: ReactNode };

function IconFrame({
  size = 24,
  label,
  decorative = true,
  className,
  children,
  ...props
}: IconFrameProps) {
  const isLabeled = !decorative && Boolean(label);

  return (
    <svg
      {...props}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`bookplate-icon ${className ?? ""}`.trim()}
      aria-hidden={decorative ? true : undefined}
      aria-label={isLabeled ? label : undefined}
      role={isLabeled ? "img" : undefined}
      focusable="false"
    >
      {children}
    </svg>
  );
}

const ink = "currentColor";
const blue = "var(--brand-glow)";
const gold = "var(--brand-gold)";

export function RecommendationIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M8 12.5C8 10.57 9.57 9 11.5 9H22c2.21 0 4 1.79 4 4v26c-1.64-1.42-3.4-2.13-5.28-2.13H11.5A3.5 3.5 0 0 0 8 40.37V12.5Z" fill={blue} opacity=".2" />
      <path d="M40 12.5C40 10.57 38.43 9 36.5 9H26c-2.21 0-4 1.79-4 4v26c1.64-1.42 3.4-2.13 5.28-2.13H36.5a3.5 3.5 0 0 1 3.5 3.5V12.5Z" fill={gold} opacity=".2" />
      <path d="M8 12.5C8 10.57 9.57 9 11.5 9H22c2.21 0 4 1.79 4 4v26c-1.64-1.42-3.4-2.13-5.28-2.13H11.5A3.5 3.5 0 0 0 8 40.37V12.5ZM40 12.5C40 10.57 38.43 9 36.5 9H26c-2.21 0-4 1.79-4 4v26c1.64-1.42 3.4-2.13 5.28-2.13H36.5a3.5 3.5 0 0 1 3.5 3.5V12.5Z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path className="bookplate-lift" d="m30 25 2-4 2 4 4 .5-3 2.8.8 4.2-3.8-2-3.8 2 .8-4.2-3-2.8 4-.5Z" fill={gold} stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M29 17h7M29 20h4" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity=".6" />
    </IconFrame>
  );
}

export function TopListIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M10 15h26v24H10z" fill={blue} opacity=".18" />
      <path d="M10 15h26v24H10zM14 11h26v24M6 19h26v24" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 25h11M17 29h7" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity=".65" />
      <path className="bookplate-lift" d="m33 22 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4L33 22Z" fill={gold} stroke={ink} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10 39h26" stroke={ink} strokeWidth="2" strokeLinecap="round" />
    </IconFrame>
  );
}

export function QuizIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M10 9.5h20a4 4 0 0 1 4 4v24a2 2 0 0 1-2 2H14a4 4 0 0 1-4-4v-26Z" fill={blue} opacity=".18" />
      <path d="M10 9.5h20a4 4 0 0 1 4 4v24a2 2 0 0 1-2 2H14a4 4 0 0 1-4-4v-26ZM10 9.5v26a4 4 0 0 0 4 4" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <rect x="16" y="17" width="13" height="11" rx="2" fill="var(--brand-paper)" stroke={ink} strokeWidth="1.6" />
      <path d="M19 21h7M19 24h4" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
      <path className="bookplate-twinkle" d="m35 11 1.3 3.2L39.5 16l-3.2 1.3L35 20.5l-1.3-3.2-3.2-1.3 3.2-1.8L35 11Z" fill={gold} stroke={ink} strokeWidth="1.3" strokeLinejoin="round" />
    </IconFrame>
  );
}

export function ICloudLibraryIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M15 35h20a7 7 0 0 0 1-13.93A10 10 0 0 0 17 18.5 6.5 6.5 0 0 0 15 35Z" fill={blue} opacity=".18" />
      <path d="M15 35h20a7 7 0 0 0 1-13.93A10 10 0 0 0 17 18.5 6.5 6.5 0 0 0 15 35Z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 25c1.6-2.3 3.65-3.45 6.15-3.45 2.36 0 4.3.93 5.82 2.8" stroke={gold} strokeWidth="2" strokeLinecap="round" />
      <path className="bookplate-sync" d="m29.5 21.8.5 3.5-3.4-.6M30 30.5c-1.6 2.3-3.65 3.45-6.15 3.45-2.36 0-4.3-.93-5.82-2.8" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m18 31.2-.5-3.5 3.4.6" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 26v8M26 26v8" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
    </IconFrame>
  );
}

export function ReadingHistoryIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M9 11.5h12a4 4 0 0 1 4 4v24c-1.45-1.23-3.1-1.84-4.95-1.84H9V11.5Z" fill={blue} opacity=".2" />
      <path d="M9 11.5h12a4 4 0 0 1 4 4v24c-1.45-1.23-3.1-1.84-4.95-1.84H9V11.5ZM39 11.5H27a4 4 0 0 0-4 4v24c1.45-1.23 3.1-1.84 4.95-1.84H39V11.5Z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 17v19M35 17v19" stroke={gold} strokeWidth="1.7" strokeLinecap="round" opacity=".85" />
      <circle className="bookplate-pulse" cx="35" cy="20" r="2.5" fill={gold} stroke={ink} strokeWidth="1.3" />
      <path d="M35 22.5v7M35 29.5v5.5" stroke={ink} strokeWidth="1.3" strokeLinecap="round" opacity=".6" />
      <path d="M29 25h4M29 30h4" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
    </IconFrame>
  );
}

export function OfflineLibraryIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M10 12h13a4 4 0 0 1 4 4v24c-1.3-1-2.85-1.5-4.65-1.5H10V12Z" fill={blue} opacity=".2" />
      <path d="M10 12h13a4 4 0 0 1 4 4v24c-1.3-1-2.85-1.5-4.65-1.5H10V12ZM38 12H29M38 18H32" stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M32 25.5a8 8 0 0 1 5.5 2.2M34.5 29.5a4 4 0 0 1 3 1.2" stroke={gold} strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <path d="m30 24 8 10" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <circle cx="38" cy="35" r="1.5" fill={ink} />
      <path d="M27 39h11" stroke={ink} strokeWidth="2" strokeLinecap="round" />
    </IconFrame>
  );
}

export function ScanFrameIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M17 14h14v20H17z" fill={blue} opacity=".22" />
      <path d="M17 14h14v20H17z" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 17v-4a3 3 0 0 1 3-3h4M40 17v-4a3 3 0 0 0-3-3h-4M8 31v4a3 3 0 0 0 3 3h4M40 31v4a3 3 0 0 1-3 3h-4" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path className="bookplate-scan" d="M11 25h26" stroke={gold} strokeWidth="2" strokeLinecap="round" />
      <path d="M20 18h8M20 21h5" stroke={ink} strokeWidth="1.3" strokeLinecap="round" opacity=".65" />
    </IconFrame>
  );
}

export function OcrPageIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M12 8h18l6 6v26H12V8Z" fill={blue} opacity=".18" />
      <path d="M30 8v6h6M12 8h18l6 6v26H12V8Z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 20h13M18 25h8M18 30h13" stroke={ink} strokeWidth="1.7" strokeLinecap="round" opacity=".65" />
      <circle cx="15" cy="20" r="1.5" fill={gold} />
      <circle cx="15" cy="25" r="1.5" fill={gold} />
      <circle cx="15" cy="30" r="1.5" fill={gold} />
      <path className="bookplate-pulse" d="M36 31.5h4M38 29.5v4" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
    </IconFrame>
  );
}

export function CloudSyncIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M13 35h22a7 7 0 0 0 .8-13.95A10 10 0 0 0 16 18.4 6.5 6.5 0 0 0 13 35Z" fill={blue} opacity=".17" />
      <path d="M13 35h22a7 7 0 0 0 .8-13.95A10 10 0 0 0 16 18.4 6.5 6.5 0 0 0 13 35Z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path className="bookplate-sync" d="M18 27c1.3-2.8 3.4-4.2 6.3-4.2 2.5 0 4.4 1 5.7 3" stroke={gold} strokeWidth="2" strokeLinecap="round" />
      <path d="m29.2 23.7.8 3.4-3.4-.4M30 30.7c-1.3 2.8-3.4 4.2-6.3 4.2-2.5 0-4.4-1-5.7-3" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m18.8 34-.8-3.4 3.4.4" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

export function VoiceSearchIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <rect x="18" y="9" width="12" height="22" rx="6" fill={blue} opacity=".2" />
      <rect x="18" y="9" width="12" height="22" rx="6" stroke={ink} strokeWidth="2" />
      <path d="M12 25a12 12 0 0 0 24 0M24 37v4M19 41h10" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path className="bookplate-twinkle" d="m35 11 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z" fill={gold} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
    </IconFrame>
  );
}

export function BarcodeSearchIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M11 12h26v25H11z" fill={blue} opacity=".16" />
      <path d="M11 12h26v25H11z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 18v13M19 18v13M23 18v13M27 18v13M31 18v13" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="35.5" cy="34.5" r="5" fill={gold} stroke={ink} strokeWidth="1.7" />
      <path d="m39 38 3 3" stroke={ink} strokeWidth="2" strokeLinecap="round" />
    </IconFrame>
  );
}

export function TextSearchIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M10 10h24v26H10z" fill={blue} opacity=".16" />
      <path d="M10 10h24v26H10z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 17h12M16 22h9M16 27h7" stroke={ink} strokeWidth="1.7" strokeLinecap="round" opacity=".7" />
      <circle cx="34" cy="32" r="5" fill={gold} stroke={ink} strokeWidth="1.7" />
      <path d="m37.5 35.5 3 3" stroke={ink} strokeWidth="2" strokeLinecap="round" />
    </IconFrame>
  );
}

export function OnDevicePrivacyIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M24 8 37 13v10c0 8-5.25 13.75-13 17-7.75-3.25-13-9-13-17V13l13-5Z" fill={blue} opacity=".18" />
      <path d="M24 8 37 13v10c0 8-5.25 13.75-13 17-7.75-3.25-13-9-13-17V13l13-5Z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="m18 24 4 4 8-8" stroke={gold} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 16.5h18" stroke={ink} strokeWidth="1.3" strokeLinecap="round" opacity=".6" />
    </IconFrame>
  );
}

export function PrivacyManifestIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M12 8h18l6 6v26H12V8Z" fill={blue} opacity=".18" />
      <path d="M30 8v6h6M12 8h18l6 6v26H12V8Z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 21h13M18 27h13M18 33h8" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <path d="m15 21 1 1 2-2M15 27l1 1 2-2M15 33l1 1 2-2" stroke={gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

export function DataExportIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M11 10h23v27H11z" fill={blue} opacity=".17" />
      <path d="M11 10h23v27H11z" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 17h11M17 22h7" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity=".65" />
      <path d="M25 31h13M33 26l5 5-5 5" stroke={gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

export function QuoteMarkIcon(props: BookplateIconProps) {
  return (
    <IconFrame {...props}>
      <path d="M10 13h12v11.5c0 7-3.5 10.5-10.5 10.5v-5c2.5 0 3.5-1.2 3.5-3.5H10V13ZM26 13h12v11.5c0 7-3.5 10.5-10.5 10.5v-5c2.5 0 3.5-1.2 3.5-3.5H26V13Z" fill={blue} opacity=".22" />
      <path d="M10 13h12v11.5c0 7-3.5 10.5-10.5 10.5v-5c2.5 0 3.5-1.2 3.5-3.5H10V13ZM26 13h12v11.5c0 7-3.5 10.5-10.5 10.5v-5c2.5 0 3.5-1.2 3.5-3.5H26V13Z" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="15" cy="18" r="1.5" fill={gold} />
      <circle cx="31" cy="18" r="1.5" fill={gold} />
    </IconFrame>
  );
}
