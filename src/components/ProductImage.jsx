import { useState } from "react";
import { ImageOff } from "lucide-react";

export default function ProductImage({
  src,
  alt,
  name,
  dosageForm,
  className = "h-full w-full object-contain",
  fallbackClassName = "",
  iconSize = 28,
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasError = !src || failedSrc === src;

  const resolvedAlt =
    alt ||
    [name, dosageForm].filter(Boolean).join(" - ") ||
    "Pharmaceutical product";

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`${resolvedAlt} (product image unavailable)`}
        className={`flex flex-col items-center justify-center gap-2.5 text-center text-navy/45 ${fallbackClassName}`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-navy/40 shadow-sm">
          <ImageOff size={iconSize} strokeWidth={1.5} />
        </span>
        <span className="max-w-44 text-xs font-medium text-navy/55">
          Product image coming soon
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={resolvedAlt}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
