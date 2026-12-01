"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MotionProvider } from "@/components/layout/motion-provider";

export interface GalleryImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

/**
 * Képernyőkép-galéria. A nagyított nézet natív <dialog> elem: kezeli a
 * fókuszcsapdát és az Escape billentyűt; a nyilakkal lapozni lehet.
 */
export function ScreenshotGallery({ images }: { images: GalleryImage[] }) {
  const t = useTranslations("gallery");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const indexRef = useRef<number | null>(null);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  const open = (i: number) => {
    setDirection(0);
    setIndex(i);
    dialogRef.current?.showModal();
  };

  const close = useCallback(() => dialogRef.current?.close(), []);

  const step = useCallback(
    (delta: number) => {
      setDirection(delta);
      setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));
    },
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      // Bezáráskor a fókusz visszakerül a megnyitó bélyegképre.
      const last = indexRef.current;
      if (last !== null) triggerRefs.current[last]?.focus();
      setIndex(null);
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  const current = index !== null ? images[index] : undefined;

  return (
    <MotionProvider>
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.map((img, i) => (
          <li key={img.src} className={cn(i === 0 && images.length % 2 === 1 && "sm:col-span-2")}>
            <figure>
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden rounded-md border border-line bg-surface"
                aria-label={t("open", { title: img.alt })}
              >
                <Image
                  src={img.src}
                  width={img.width}
                  height={img.height}
                  alt=""
                  sizes={i === 0 && images.length % 2 === 1 ? "(min-width: 1200px) 760px, 100vw" : "(min-width: 1200px) 380px, (min-width: 640px) 50vw, 100vw"}
                  className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-md border border-line bg-canvas/80 text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand aria-hidden className="size-4" />
                </span>
              </button>
              {img.caption && <figcaption className="mt-3 text-sm text-subtle">{img.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={t("dialogLabel")}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          // Kattintás a háttérre bezárja a galériát.
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-fg backdrop:bg-black/90"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col p-4 sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-subtle" aria-live="polite">
                {t("position", { current: index + 1, total: images.length })}
              </p>
              <button
                type="button"
                onClick={close}
                className="inline-flex size-10 items-center justify-center rounded-md border border-line bg-surface text-fg hover:border-line-strong"
                aria-label={t("close")}
                autoFocus
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <m.div
                  key={current.src}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -24 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
                </m.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface hover:border-line-strong"
                aria-label={t("previous")}
              >
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <p className="text-center text-sm text-muted">{current.caption ?? current.alt}</p>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface hover:border-line-strong"
                aria-label={t("next")}
              >
                <ChevronRight aria-hidden className="size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </MotionProvider>
  );
}
