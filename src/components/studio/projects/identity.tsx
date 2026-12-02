import type { Locale } from "@/types/content";
import type { StudioPaletteColor, StudioTypeface } from "@/types/studio";

/** Kontrasztos felirat választása a szín világossága alapján (relatív luminancia). */
const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

const contrast = (a: string, b: string): number => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1! + 0.05) / (l2! + 0.05);
};

/** A színmezőn olvasható szövegszín: elsősorban a Studio saját tónusai (min. 4,5:1), különben a legjobb kontrasztú fekete/fehér. */
function readableOn(hex: string): string {
  const candidates = ["#171717", "#f4f2ed", "#000000", "#ffffff"];
  const preferred = candidates.slice(0, 2).find((c) => contrast(hex, c) >= 4.5);
  return preferred ?? candidates.reduce((best, c) => (contrast(hex, c) > contrast(hex, best) ? c : best));
}

// Az oszlopszám a színek számához igazodik, hogy ne maradjon félig üres sor
// (a Tailwind miatt teljes osztálynevek kellenek).
const paletteColumns: Record<number, string> = {
  1: "sm:grid-cols-2 lg:grid-cols-2",
  2: "sm:grid-cols-2 lg:grid-cols-2",
  3: "sm:grid-cols-3 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-3 lg:grid-cols-5",
  6: "sm:grid-cols-3 lg:grid-cols-6",
};

/** Színpaletta-bemutató: nagy színmezők névvel, hexkóddal és felhasználási móddal. */
export function PaletteSwatches({ colors, locale }: { colors: StudioPaletteColor[]; locale: Locale }) {
  const columns = paletteColumns[colors.length] ?? "sm:grid-cols-3 lg:grid-cols-4";
  return (
    <ul className={`grid grid-cols-2 gap-px bg-line ${columns}`}>
      {colors.map((color) => (
        <li key={color.hex + color.name.en} className="bg-canvas">
          <div className="flex aspect-[4/5] flex-col justify-end p-4" style={{ backgroundColor: color.hex, color: readableOn(color.hex) }}>
            <span className="font-mono text-xs uppercase">{color.hex}</span>
          </div>
          <div className="p-4">
            <p className="text-sm font-medium text-fg">{color.name[locale]}</p>
            {color.usage && <p className="mt-1 text-xs leading-relaxed text-muted">{color.usage[locale]}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Tipográfiabemutató: betűcsalád, szerep és mintamondat. */
export function TypographySpecimen({ faces, locale }: { faces: StudioTypeface[]; locale: Locale }) {
  return (
    <ul className="border-t border-line">
      {faces.map((face) => (
        <li key={face.family + face.role.en} className="grid gap-3 border-b border-line py-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <p className="text-sm font-medium text-fg">{face.family}</p>
            <p className="studio-eyebrow mt-2">{face.role[locale]}</p>
          </div>
          <p
            className="text-4xl leading-tight text-fg lg:col-span-9 lg:text-5xl"
            style={{ fontFamily: face.cssFamily ?? "var(--font-display)" }}
          >
            {face.sample?.[locale] ?? face.family}
          </p>
        </li>
      ))}
    </ul>
  );
}
