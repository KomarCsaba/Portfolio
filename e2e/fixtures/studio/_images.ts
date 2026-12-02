import type { StudioImage } from "@/types/studio";

// Tesztképek (STUDIO_FIXTURES=1 buildnél a public/studio/__fixtures__ mappába másolva).
const image = (name: string, width: number, height: number, label: string, fullPage = false): StudioImage => ({
  src: `/studio/__fixtures__/${name}.png`,
  width,
  height,
  alt: { hu: `Tesztkép: ${label}`, en: `Test image: ${label}` },
  caption: { hu: `Tesztképaláírás: ${label}`, en: `Test caption: ${label}` },
  ...(fullPage ? { fullPage: true } : {}),
});

export const fixtureImages = {
  cover: image("cover", 1440, 900, "borító"),
  desktopA: image("desktop-a", 1440, 900, "asztali A"),
  desktopB: image("desktop-b", 1440, 900, "asztali B"),
  fullPage: image("fullpage", 1440, 2400, "teljes oldal", true),
  mobileA: image("mobile-a", 390, 844, "mobil A"),
  mobileB: image("mobile-b", 390, 844, "mobil B"),
  detail: image("detail", 1200, 900, "részlet"),
};
