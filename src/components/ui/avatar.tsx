import Image from "next/image";
import { cn, initials } from "@/lib/utils";

/** Profilkép, vagy amíg nincs feltöltve, egy semleges monogram. */
export function Avatar({
  name,
  src,
  size = 64,
  className,
}: {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        className={cn("rounded-md border border-line object-cover", className)}
      />
    );
  }
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={cn(
        "texture-dots inline-flex shrink-0 items-center justify-center rounded-md border border-line bg-surface-2 font-mono text-muted",
        size >= 96 ? "text-2xl" : "text-sm",
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
