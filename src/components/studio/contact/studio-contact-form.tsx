"use client";

import { Suspense, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Check, Copy, Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type FeatureKey = "multilingual" | "contactForm" | "shop" | "booking" | "blog" | "accounts" | "integrations" | "content";
const featureKeys: FeatureKey[] = ["multilingual", "contactForm", "shop", "booking", "blog", "accounts", "integrations", "content"];

interface FormState {
  company: string;
  industry: string;
  website: string;
  projectType: string;
  features: FeatureKey[];
  budget: string;
  timing: string;
  description: string;
  name: string;
  email: string;
  phone: string;
}

const empty: FormState = {
  company: "",
  industry: "",
  website: "",
  projectType: "",
  features: [],
  budget: "",
  timing: "",
  description: "",
  name: "",
  email: "",
  phone: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

/**
 * Üzleti kapcsolatfelvétel. Az adatokból a böngészőben áll össze egy projektleírás.
 *
 * Küldés csak megfelelő konfigurációval érhető el (studioConfig.contact):
 * - formEndpoint: POST a megadott végpontra (csak adatkezelési tájékoztatás után állítsd be);
 * - email: a látogató saját levelezőprogramjában nyílik meg az összeállított levél (mailto).
 * Ha egyik sincs megadva, nincs küldés gomb és sikerjelzés – a leírás csak másolható,
 * és semmilyen adat nem hagyja el a böngészőt.
 */
type FormProps = {
  email?: string;
  formEndpoint?: string;
  projects: { slug: string; title: string }[];
  services: { id: string; title: string }[];
  websiteTypes: { id: string; label: string }[];
};

type Query = { get(name: string): string | null };
const noQuery: Query = { get: () => null };

export function StudioContactForm(props: FormProps) {
  // A keresési paraméterek csak kliensoldalon olvashatók. A tartalék ugyanaz az űrlap
  // előválasztás nélkül, így a statikus HTML-ben is benne van, és betöltéskor nem ugrik a lábléc.
  return (
    <Suspense fallback={<ContactForm {...props} searchParams={noQuery} />}>
      <ContactFormWithQuery {...props} />
    </Suspense>
  );
}

function ContactFormWithQuery(props: FormProps) {
  return <ContactForm {...props} searchParams={useSearchParams()} />;
}

function ContactForm({
  email,
  formEndpoint,
  projects,
  services,
  websiteTypes,
  searchParams,
}: FormProps & { searchParams: Query }) {
  const t = useTranslations("studio.contact");
  const formId = useId();
  const sending = useRef(false);
  const trap = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<FormState>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [sendStatus, setSendStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Előválasztás referenciaoldalról (?project=slug) vagy szolgáltatásoldalról (?service=id).
  // Csak ismert, publikált azonosító fogadható el.
  const reference = projects.find((p) => p.slug === searchParams.get("project"));
  const service = services.find((s) => s.id === searchParams.get("service"));

  const errors = {
    // Küldésnél az e-mail-cím kötelező, hogy válaszolni tudjunk.
    email: state.email ? (emailPattern.test(state.email) ? undefined : t("invalidEmail")) : formEndpoint ? t("emailRequired") : undefined,
    website: state.website && !isUrl(state.website) ? t("invalidUrl") : undefined,
  };

  const summary = useMemo(() => {
    const labels = (key: string) => t(`summaryLabels.${key}` as Parameters<typeof t>[0]);
    const typeLabel = websiteTypes.find((w) => w.id === state.projectType)?.label;
    const rows: [string, string | undefined][] = [
      [labels("reference"), reference?.title],
      [labels("service"), service?.title],
      [labels("company"), state.company],
      [labels("industry"), state.industry],
      [labels("website"), state.website],
      [labels("projectType"), typeLabel],
      [labels("features"), state.features.map((f) => t(`featureOptions.${f}`)).join(", ")],
      [labels("budget"), state.budget],
      [labels("timing"), state.timing],
      [labels("description"), state.description],
      [labels("name"), state.name],
      [labels("email"), state.email],
      [labels("phone"), state.phone],
    ];
    const filled = rows.filter(([, value]) => value && value.trim().length > 0);
    if (filled.length === 0) return "";
    return [labels("heading"), "", ...filled.map(([label, value]) => `${label}: ${value!.trim()}`)].join("\n");
  }, [state, reference, service, websiteTypes, t]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
    setSendStatus("idle");
    setCopyStatus("idle");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, website: true });
    if (sending.current || !formEndpoint || !summary || errors.email || errors.website) return;
    sending.current = true;
    setSendStatus("sending");
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...state, reference: reference?.slug, service: service?.id, summary, homepage: trap.current?.value ?? "" }),
      });
      setSendStatus(response.ok ? "sent" : "error");
    } catch {
      setSendStatus("error");
    } finally {
      sending.current = false;
    }
  };

  const field = "mt-2 block w-full border border-line bg-canvas px-4 py-3 text-[0.9375rem] text-fg transition-colors placeholder:text-muted hover:border-line-strong focus:border-fg";
  const label = "block text-sm font-medium text-fg";
  const mailto = email && summary ? `mailto:${email}?subject=${encodeURIComponent(t("summaryLabels.heading"))}&body=${encodeURIComponent(summary)}` : undefined;

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
      <form id={formId} onSubmit={submit} noValidate className="space-y-14 lg:col-span-7">
        {(reference || service) && (
          <p className="border-l-2 border-accent bg-surface px-4 py-3 text-sm text-fg">
            {reference ? t("reference", { title: reference.title }) : t("service", { title: service!.title })}
          </p>
        )}

        <fieldset disabled={sendStatus === "sending"} className="space-y-6">
          <legend className="studio-eyebrow mb-6">01 — {t("fieldsets.business")}</legend>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className={label}>
              {t("fields.company")}
              <input className={field} name="company" autoComplete="organization" value={state.company} onChange={(e) => set("company", e.target.value)} />
            </label>
            <label className={label}>
              {t("fields.industry")}
              <input className={field} name="industry" value={state.industry} onChange={(e) => set("industry", e.target.value)} />
            </label>
          </div>
          <label className={label}>
            {t("fields.website")}
            <input
              className={field}
              name="website"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="https://"
              value={state.website}
              aria-invalid={Boolean(touched.website && errors.website)}
              aria-describedby={touched.website && errors.website ? `${formId}-website-error` : undefined}
              onBlur={() => setTouched((v) => ({ ...v, website: true }))}
              onChange={(e) => set("website", e.target.value)}
            />
            {touched.website && errors.website && (
              <span id={`${formId}-website-error`} className="mt-2 block text-sm font-normal text-[#9b2c2c]">
                {errors.website}
              </span>
            )}
          </label>
        </fieldset>

        <fieldset disabled={sendStatus === "sending"} className="space-y-6">
          <legend className="studio-eyebrow mb-6">02 — {t("fieldsets.project")}</legend>
          <label className={label}>
            {t("fields.projectType")}
            <select className={cn(field, "appearance-none")} name="projectType" value={state.projectType} onChange={(e) => set("projectType", e.target.value)}>
              <option value="">{t("fields.projectTypePlaceholder")}</option>
              {websiteTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className={label}>{t("fields.features")}</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {featureKeys.map((key) => {
                const checked = state.features.includes(key);
                return (
                  <label
                    key={key}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 border px-4 py-2.5 text-sm transition-colors",
                      checked ? "border-fg text-fg" : "border-line text-muted hover:border-line-strong",
                    )}
                  >
                    <input
                      type="checkbox"
                      className="size-4 accent-[#171717]"
                      checked={checked}
                      onChange={() => set("features", checked ? state.features.filter((f) => f !== key) : [...state.features, key])}
                    />
                    {t(`featureOptions.${key}`)}
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className={label}>
              {t("fields.budget")}
              <input className={field} name="budget" value={state.budget} onChange={(e) => set("budget", e.target.value)} />
            </label>
            <label className={label}>
              {t("fields.timing")}
              <input className={field} name="timing" value={state.timing} onChange={(e) => set("timing", e.target.value)} />
            </label>
          </div>
          <label className={label}>
            {t("fields.description")}
            <textarea className={cn(field, "min-h-40 resize-y")} name="description" value={state.description} onChange={(e) => set("description", e.target.value)} />
          </label>
        </fieldset>

        <fieldset disabled={sendStatus === "sending"} className="space-y-6">
          <legend className="studio-eyebrow mb-6">03 — {t("fieldsets.contact")}</legend>
          <label className={label}>
            {t("fields.name")}
            <input className={field} name="name" autoComplete="name" value={state.name} onChange={(e) => set("name", e.target.value)} />
          </label>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className={label}>
              {t(formEndpoint ? "fields.emailRequired" : "fields.email")}
              <input
                className={field}
                name="email"
                type="email"
                autoComplete="email"
                value={state.email}
                aria-required={formEndpoint ? true : undefined}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? `${formId}-email-error` : undefined}
                onBlur={() => setTouched((v) => ({ ...v, email: true }))}
                onChange={(e) => set("email", e.target.value)}
              />
              {touched.email && errors.email && (
                <span id={`${formId}-email-error`} className="mt-2 block text-sm font-normal text-[#9b2c2c]">
                  {errors.email}
                </span>
              )}
            </label>
            <label className={label}>
              {t("fields.phone")}
              <input className={field} name="phone" type="tel" autoComplete="tel" value={state.phone} onChange={(e) => set("phone", e.target.value)} />
            </label>
          </div>
        </fieldset>

        {formEndpoint && (
          <div>
            {/* Csapdamező robotok ellen: látogató nem látja és nem éri el billentyűzettel. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <input ref={trap} type="text" name="homepage" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
            <p className="mb-5 max-w-xl text-sm leading-relaxed text-muted">{t("send.privacy")}</p>
            <button type="submit" data-variant="solid" className="studio-button" disabled={sendStatus === "sending" || !summary}>
              {sendStatus === "sending" ? t("send.sending") : t("send.submit")}
            </button>
            <p aria-live="polite" className="mt-4 text-sm">
              {sendStatus === "sent" && <span className="text-fg">{t("send.success")}</span>}
              {sendStatus === "error" && <span className="text-[#9b2c2c]">{t("send.error")}</span>}
            </p>
          </div>
        )}
      </form>

      <aside aria-labelledby={`${formId}-summary`} className="lg:col-span-4 lg:col-start-9">
        <div className="lg:sticky lg:top-28">
          <h2 id={`${formId}-summary`} className="studio-display text-3xl text-fg">
            {t("summary.title")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t(formEndpoint ? "summary.leadSend" : "summary.lead")}</p>
          <pre
            data-testid="studio-brief"
            className="mt-6 max-h-[28rem] min-h-40 overflow-auto border border-line bg-surface p-5 font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap text-fg"
          >
            {summary || t("summary.empty")}
          </pre>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copy} disabled={!summary} data-variant="outline" className="studio-button disabled:cursor-not-allowed disabled:opacity-40">
              {copyStatus === "copied" ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
              {t("summary.copy")}
            </button>
            {mailto && (
              <a href={mailto} data-variant="solid" className="studio-button">
                <Mail aria-hidden className="size-4" />
                {t("send.mailto")}
              </a>
            )}
          </div>
          <p aria-live="polite" className="mt-3 min-h-5 text-sm text-muted">
            {copyStatus === "copied" && t("summary.copied")}
            {copyStatus === "failed" && t("summary.copyFailed")}
          </p>

          {!email && !formEndpoint && (
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="text-base font-medium text-fg">{t("unavailable.title")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t("unavailable.body")}</p>
              <Link href="/contact" className="studio-link mt-4 inline-block text-sm text-fg">
                {t("unavailable.engineeringContact")}
              </Link>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
