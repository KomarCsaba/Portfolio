import { notFound } from "next/navigation";

// Minden ismeretlen /studio/... útvonal a Studio saját 404-oldalára fut.
export default function StudioCatchAllPage() {
  notFound();
}
