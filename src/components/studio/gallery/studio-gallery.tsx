"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { MotionProvider } from "@/components/layout/motion-provider";
import { BrowserFrame, PhoneFrame } from "@/components/studio/gallery/device-frames";
import { cn } from "@/lib/utils";

export interface StudioGalleryImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  fullPage?: boolean;
}

/**
 * Studio-galéria: böngésző- vagy telefonkeretes bélyegképek és teljes képernyős lightbox.
 *
 * - A lightbox natív <dialog>: fókuszcsapda, Escape, a fókusz bezáráskor visszatér.
 * - Lapozás nyilakkal, gombokkal és érintéses húzással (pointer események, 48 px küszöb).
 * - Teljes oldalas képernyőmentés (fullPage) görgethető nézetben, teljes szélességben jelenik meg.
 * - Élő iframe nincs: kizárólag képek, így a betöltés gyors és kiszámítható.
 */
export function StudioGallery({
  images,
  frame = "plain",
  frameLabel,
  columns = 2,
}: {
  images: StudioGalleryImage[];
  frame?: "browser" | "phone" | "plain";
  frameLabel?: string;
  columns?: 1 | 2 | 3;
}) {
  const t = useTranslations("studio.gallery");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointerStart = useRef<number | null>(null);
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
      if (images.length < 2) return;
      setDirection(delta);
      setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));
    },
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      const last = indexRef.current;
      if (last !== null) triggerRefs.current[last]?.focus();
      setIndex(null);
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") pointerStart.current = e.clientX;
  };
  const onPointerUp = (e: ReactPointerEvent) => {
    if (pointerStart.current === null) return;
    const delta = e.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1);
  };

  const current = index !== null ? images[index] : undefined;
  const Frame = frame === "browser" ? BrowserFrame : frame === "phone" ? PhoneFrame : null;

  return (
    <MotionProvider>
      <ul
        className={cn(
          "grid gap-6 lg:gap-8",
          frame === "phone" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : columns === 1 ? "" : columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
        )}
      >
        {images.map((img, i) => {
          const thumb = (
            <Image
              src={img.src}
              width={img.width}
              height={img.height}
              alt=""
              sizes={frame === "phone" ? "(min-width: 1024px) 22vw, 45vw" : columns === 1 ? "(min-width: 1320px) 1224px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              className={cn(
                "h-auto w-full transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.02]",
                img.fullPage && "aspect-[4/3] object-cover object-top",
              )}
            />
          );
          return (
            <li key={img.src}>
              <figure>
                <button
                  ref={(el) => {
                    triggerRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => open(i)}
                  className="group relative block w-full text-left"
                  aria-label={t("open", { title: img.alt })}
                >
                  {Frame ? (
                    <Frame label={frame === "browser" ? frameLabel : undefined}>
                      <div className="overflow-hidden">{thumb}</div>
                    </Frame>
                  ) : (
                    <div className="overflow-hidden border border-line">{thumb}</div>
                  )}
                  <span className="absolute top-11 right-3 inline-flex size-9 items-center justify-center bg-canvas/90 text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand aria-hidden className="size-4" />
                  </span>
                </button>
                {img.caption && <figcaption className="mt-3 text-sm leading-relaxed text-muted">{img.caption}</figcaption>}
              </figure>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={t("dialog")}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-[#f4f2ed] backdrop:bg-[#101010]/95"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col p-4 sm:p-8" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-[#b8b5ad]" aria-live="polite">
                {t("position", { current: index + 1, total: images.length })}
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="inline-flex size-11 items-center justify-center border border-white/25 hover:border-white/60"
                aria-label={t("close")}
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>

            <div className={cn("relative min-h-0 flex-1 py-4", current.fullPage ? "overflow-y-auto" : "flex items-center justify-center")}>
              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <m.div
                  key={current.src}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -32 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("relative w-full", current.fullPage ? "mx-auto max-w-5xl" : "h-full")}
                >
                  {current.fullPage ? (
                    <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="(min-width: 1024px) 1024px, 100vw" className="h-auto w-full" />
                  ) : (
                    <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
                  )}
                </m.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={images.length < 2}
                className="inline-flex size-11 shrink-0 items-center justify-center border border-white/25 hover:border-white/60 disabled:opacity-30"
                aria-label={t("previous")}
              >
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <p className="text-center text-sm text-[#d7d4cc]">{current.caption ?? current.alt}</p>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={images.length < 2}
                className="inline-flex size-11 shrink-0 items-center justify-center border border-white/25 hover:border-white/60 disabled:opacity-30"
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
