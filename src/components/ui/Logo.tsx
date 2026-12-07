export default function Logo({ className = "h-9 w-auto", dark = false }: { className?: string; dark?: boolean }) {
  const navyColor = dark ? "#FFFFFF" : "#0F2347";
  const goldColor = "#C9A227";

  return (
    <div className={`flex items-center gap-3 font-heading font-bold text-lg tracking-tight select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="w-8 h-8 shrink-0 overflow-visible"
        aria-hidden="true"
      >
        {/* Outer Globe Circle */}
        <circle cx="32" cy="32" r="28" fill="none" stroke={navyColor} strokeWidth="2.5" />
        {/* Globe Lat/Long grid lines */}
        <ellipse cx="32" cy="32" rx="28" ry="12" fill="none" stroke={navyColor} strokeWidth="1.5" strokeDasharray="3 2" opacity="0.6" />
        <line x1="32" y1="4" x2="32" y2="60" stroke={navyColor} strokeWidth="1.5" strokeDasharray="3 2" opacity="0.6" />
        <ellipse cx="32" cy="32" rx="14" ry="28" fill="none" stroke={navyColor} strokeWidth="1.5" opacity="0.5" />

        {/* Compass Dial Ring */}
        <circle cx="32" cy="32" r="18" fill={dark ? "#0F2347" : "#FFFFFF"} stroke={goldColor} strokeWidth="2" />

        {/* Compass Needle - Gold tip pointing North */}
        <polygon points="32,16 36,32 32,30 28,32" fill={goldColor} />
        {/* Compass Needle - Navy/Dark tail pointing South */}
        <polygon points="32,48 36,32 32,30 28,32" fill={navyColor} opacity="0.8" />
        {/* Center pivot dot */}
        <circle cx="32" cy="30" r="2.5" fill={goldColor} stroke={navyColor} strokeWidth="1" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-[15px] font-extrabold tracking-tight ${dark ? "text-white" : "text-[#0F2347]"}`}>
          Coast to Coast
        </span>
        <span className={`text-[11px] font-medium tracking-wider uppercase ${dark ? "text-[#C9A227]" : "text-[#C9A227]"}`}>
          Web Design
        </span>
      </span>
    </div>
  );
}
