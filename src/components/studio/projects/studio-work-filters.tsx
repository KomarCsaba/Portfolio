"use client";

import { Children, useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export interface FilterableItem {
  slug: string;
  industry: string;
  websiteType: string;
}

/**
 * Adatvezérelt szűrés iparág és weboldaltípus szerint. A kártyák szerveroldalon renderelődnek
 * (children), a szűrő csak elrejti a nem illeszkedőket – JavaScript nélkül minden látszik.
 * A szűrőcsoport csak akkor jelenik meg, ha a szerver adott hozzá értékeket.
 */
export function StudioWorkFilters({
  items,
  industries,
  websiteTypes,
  websiteTypeLabels,
  children,
}: {
  items: FilterableItem[];
  industries: string[];
  websiteTypes: string[];
  websiteTypeLabels: Record<string, string>;
  children: ReactNode;
}) {
  const t = useTranslations("studio.work");
  const [industry, setIndustry] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);
  const cards = Children.toArray(children);

  const visible = useMemo(
    () => items.map((item) => (!industry || item.industry === industry) && (!type || item.websiteType === type)),
    [items, industry, type],
  );
  const count = visible.filter(Boolean).length;

  const groups = [
    { key: "industry", label: t("filters.industry"), values: industries, current: industry, set: setIndustry, format: (v: string) => v },
    { key: "type", label: t("filters.type"), values: websiteTypes, current: type, set: setType, format: (v: string) => websiteTypeLabels[v] ?? v },
  ].filter((g) => g.values.length > 0);

  return (
    <div>
      {groups.length > 0 && (
        <div role="group" aria-label={t("filters.label")} className="mb-14 grid gap-6 border-y border-line py-6 lg:grid-cols-12">
          {groups.map((group) => (
            <fieldset key={group.key} className="lg:col-span-6">
              <legend className="studio-eyebrow mb-3">{group.label}</legend>
              <div className="flex flex-wrap gap-2">
                {[null, ...group.values].map((value) => {
                  const active = group.current === value;
                  return (
                    <button
                      key={value ?? "all"}
                      type="button"
                      aria-pressed={active}
                      onClick={() => group.set(value)}
                      className={cn(
                        "min-h-11 border px-4 text-sm transition-colors duration-300",
                        active ? "border-fg bg-fg text-canvas" : "border-line text-fg hover:border-fg",
                      )}
                    >
                      {value === null ? t("filters.all") : group.format(value)}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <p aria-live="polite" className="studio-eyebrow lg:col-span-12">
            {t("count", { count })}
            {(industry || type) && (
              <button
                type="button"
                onClick={() => {
                  setIndustry(null);
                  setType(null);
                }}
                className="studio-link ml-4 normal-case tracking-normal text-fg"
              >
                {t("filters.clear")}
              </button>
            )}
          </p>
        </div>
      )}
      <ul className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        {cards.map((card, i) => (
          <li key={items[i]?.slug ?? i} hidden={!visible[i]} className="md:[&:nth-child(even_of_:not([hidden]))]:mt-28">
            {card}
          </li>
        ))}
      </ul>
      {count === 0 && <p className="studio-lead py-10">{t("filters.none")}</p>}
    </div>
  );
}
