import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Nyelvi átirányítás és -felismerés minden oldalkérésnél.
export default createMiddleware(routing);

export const config = {
  // Az API-, a Next.js belső és a statikus fájlok kimaradnak.
  matcher: "/((?!api|_next|_vercel|.*\..*).*)",
};
