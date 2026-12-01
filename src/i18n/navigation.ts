import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Nyelvérzékeny Link, router és útvonal-segédfüggvények.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
