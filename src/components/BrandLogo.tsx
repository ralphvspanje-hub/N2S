import type { Logo } from "../state/types";

type Size = "sm" | "md";

export function BrandLogo({ logo, size = "md" }: { logo: Logo; size?: Size }) {
  const dim = size === "sm" ? 28 : 40;
  const radius = size === "sm" ? 8 : 10;

  if (logo.kind === "svg") {
    return (
      <div
        style={{
          width: dim,
          height: dim,
          borderRadius: radius,
          background: logo.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
        dangerouslySetInnerHTML={{ __html: logo.svg }}
      />
    );
  }

  const isGradient = logo.bg.startsWith("linear-gradient");
  return (
    <div
      style={{
        width: dim,
        height: dim,
        borderRadius: radius,
        background: logo.bg,
        backgroundImage: isGradient ? logo.bg : undefined,
        color: logo.fg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontFamily: logo.font ?? "-apple-system, sans-serif",
        fontWeight: 700,
        fontStyle: logo.italic ? "italic" : "normal",
        fontSize: logo.fontSize ?? 16,
        lineHeight: 1,
        letterSpacing: "-0.02em",
      }}
    >
      {logo.char}
    </div>
  );
}
