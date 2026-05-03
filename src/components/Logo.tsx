type LogoSize = "sm" | "md" | "lg";

const sizes = {
  sm: { fish: 28, nameText: "text-base", tagText: "text-xs", gap: "gap-2" },
  md: { fish: 36, nameText: "text-xl", tagText: "text-sm", gap: "gap-2.5" },
  lg: { fish: 48, nameText: "text-3xl", tagText: "text-lg", gap: "gap-3" },
};

export default function Logo({ size = "md" }: { size?: LogoSize }) {
  const s = sizes[size];

  return (
    <div className={`flex items-center ${s.gap}`}>
      {/* Fish SVG */}
      <svg
        width={s.fish}
        height={s.fish}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Fish body */}
        <ellipse cx="26" cy="24" rx="14" ry="10" fill="#4AADA8" />
        {/* Tail fin */}
        <path d="M12 24 L4 16 L4 32 Z" fill="#4AADA8" />
        {/* Eye */}
        <circle cx="34" cy="21" r="2" fill="white" />
        <circle cx="34.7" cy="21" r="1" fill="#2C2420" />
        {/* Top fin */}
        <path d="M22 14 Q26 10 30 14" stroke="#B2E0DE" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Belly shine */}
        <ellipse cx="27" cy="27" rx="6" ry="3" fill="#B2E0DE" opacity="0.5" />
        {/* Bubble decorations */}
        <circle cx="41" cy="18" r="1.5" fill="#FDDEC9" opacity="0.8" />
        <circle cx="44" cy="22" r="1" fill="#FDDEC9" opacity="0.6" />
        <circle cx="42" cy="26" r="1.2" fill="#FDDEC9" opacity="0.7" />
      </svg>

      {/* Brand name */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-bold text-brand-ink tracking-tight ${s.nameText}`}
        >
          Bakso Ikan
        </span>
        <span
          className={`font-display font-semibold text-brand-peach tracking-wide ${s.tagText}`}
        >
          Akang
          {/* Wave underline */}
          <svg
            viewBox="0 0 60 6"
            className="w-full mt-0.5"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 3 Q7.5 0 15 3 Q22.5 6 30 3 Q37.5 0 45 3 Q52.5 6 60 3"
              stroke="#4AADA8"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}
