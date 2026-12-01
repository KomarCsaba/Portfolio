import { notFound } from "next/navigation";

// Minden ismeretlen, nyelvi előtaggal ellátott útvonal a lokalizált 404-oldalra fut.
export default function CatchAllPage() {
  notFound();
}
