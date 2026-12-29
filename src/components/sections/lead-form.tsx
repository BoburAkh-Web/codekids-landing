"use client";

import { LoaderCircle, Send, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { buttonClass } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { telegramUrl } from "@/config/site";
import { trackList, type TrackId } from "@/content/tracks";
import { ui } from "@/content/ui";
import { useChildAge } from "@/lib/child-age";
import type { LeadInput, LeadResponse, LeadValues } from "@/lib/lead";
import { formatPhone } from "@/lib/phone";
import { AGES, trackForAge } from "@/lib/tracks";

const t = ui.form;

/** Xato bo‘lsa, fokus ekrandagi tartib bo‘yicha birinchisiga tushadi. */
const fieldOrder = ["name", "phone", "age", "track", "note"] as const;

type Result = "idle" | "sent" | "limit" | "failed";

/** Zod faqat forma ishlatilganda yuklanadi, sahifa ochilishini sekinlashtirmaydi. */
let resolverPromise: Promise<Resolver<LeadInput, unknown, LeadValues>> | undefined;
function loadResolver() {
  resolverPromise ??= import("@/lib/lead-resolver").then((m) => m.leadResolver);
  // Tarmoq uzilib yuklanmasa, keyingi safar qayta urinadi.
  resolverPromise.catch(() => (resolverPromise = undefined));
  return resolverPromise;
}
const resolver: Resolver<LeadInput, unknown, LeadValues> = async (...args) => (await loadResolver())(...args);

async function send(values: LeadValues): Promise<Result> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(15_000),
    });
    const data = (await res.json()) as LeadResponse;
    if (res.ok && data.ok) return "sent";
    return res.status === 429 ? "limit" : "failed";
  } catch {
    return "failed";
  }
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id}>
        {label} {optional && <span className="font-normal">({t.optional})</span>}
      </Label>
      {children}
      {error && (
        <p id={`${id}-xato`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-extrabold">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={3} />
          {error}
        </p>
      )}
    </div>
  );
}

export function LeadForm({ defaultTrack }: { defaultTrack?: TrackId }) {
  const [result, setResult] = useState<Result>("idle");
  const trackTouched = useRef(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const pickedAge = useChildAge();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput, unknown, LeadValues>({
    resolver,
    defaultValues: { name: "", phone: "", age: "", track: defaultTrack ?? "", note: "", extra: "" },
    mode: "onTouched",
    shouldFocusError: false,
  });

  // Yuqorida yosh tanlangan bo‘lsa, formada ham turadi.
  useEffect(() => {
    if (pickedAge === null) return;
    setValue("age", String(pickedAge), { shouldValidate: true });
    if (!trackTouched.current) setValue("track", trackForAge(pickedAge), { shouldValidate: true });
  }, [pickedAge, setValue]);

  useEffect(() => {
    if (result === "sent") successRef.current?.focus();
  }, [result]);

  const onSubmit = handleSubmit(
    async (values) => {
      setResult("idle");
      setResult(await send(values));
    },
    (invalid) => {
      const first = fieldOrder.find((name) => invalid[name]);
      if (first) setFocus(first);
    },
  );

  // Tekshiruv kodi yuklanmay qolsa ham foydalanuvchi javobsiz qolmaydi.
  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    onSubmit(e).catch(() => setResult("failed"));
  };

  const aria = (name: keyof LeadInput) => ({
    id: `ariza-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `ariza-${name}-xato` : undefined,
  });

  const ageField = register("age");
  const trackField = register("track");

  if (result === "sent") {
    return (
      <div className="relative py-8 text-center">
        <svg viewBox="0 0 120 120" aria-hidden="true" className="mx-auto w-40 overflow-visible">
          <circle cx="60" cy="60" r="56" fill="#FFC233" />
          <path className="sent-plane" d="M28 60L92 32 72 92 56 70 92 32M56 70L28 60" fill="#FFF7EC" stroke="#2D3250" strokeWidth="6" strokeLinejoin="round" />
          <path className="sent-check" d="M34 62l18 19 34-40" pathLength="1" fill="none" stroke="#2D3250" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-6 text-[2rem] leading-tight outline-none focus-visible:shadow-none focus-visible:outline-none"
        >
          {t.successTitle}
        </h3>
        <p className="mt-2 text-lg">{t.successText}</p>
        <button
          type="button"
          onClick={() => {
            trackTouched.current = false;
            reset();
            setResult("idle");
          }}
          className={buttonClass("quiet-light", "mt-6")}
        >
          {t.successMore}
        </button>
      </div>
    );
  }

  const failed = result === "failed" || result === "limit";

  return (
    <form
      onSubmit={onFormSubmit}
      onFocus={() => void loadResolver().catch(() => undefined)}
      noValidate
      aria-labelledby="yozilish-title"
      className="grid gap-4.5"
    >
      <Field id="ariza-name" label={t.name} error={errors.name?.message}>
        <Input {...register("name")} {...aria("name")} autoComplete="name" placeholder={t.nameHint} aria-required="true" />
      </Field>

      <Field id="ariza-phone" label={t.phone} error={errors.phone?.message}>
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <Input
              {...field}
              {...aria("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+998 (__) ___-__-__"
              aria-required="true"
              onChange={(e) => {
                const el = e.target;
                const caret = el.selectionStart ?? el.value.length;
                const atEnd = caret >= el.value.length;
                const digitsBefore = el.value.slice(0, caret).replace(/\D/g, "").length;
                const next = formatPhone(el.value);
                field.onChange(next);
                if (atEnd) return;
                // O‘rtadagi raqam tuzatilganda kursor joyida qolsin.
                requestAnimationFrame(() => {
                  let pos = 0;
                  for (let seen = 0; pos < next.length && seen < digitsBefore; pos++) if (/\d/.test(next[pos]!)) seen++;
                  el.setSelectionRange(pos, pos);
                });
              }}
            />
          )}
        />
      </Field>

      <div className="grid gap-4.5 sm:grid-cols-[1fr_1.5fr]">
        <Field id="ariza-age" label={t.age} error={errors.age?.message}>
          <NativeSelect
            {...ageField}
            {...aria("age")}
            onChange={(e) => {
              void ageField.onChange(e);
              const age = Number(e.target.value);
              if (age && !trackTouched.current) setValue("track", trackForAge(age), { shouldValidate: true });
            }}
            aria-required="true"
          >
            <option value="">{t.agePlaceholder}</option>
            {AGES.map((age) => (
              <option key={age} value={age}>
                {age} {ui.years}
              </option>
            ))}
          </NativeSelect>
        </Field>

        <Field id="ariza-track" label={t.track} error={errors.track?.message}>
          <NativeSelect
            {...trackField}
            {...aria("track")}
            onChange={(e) => {
              void trackField.onChange(e);
              trackTouched.current = true;
            }}
            aria-required="true"
          >
            <option value="">{t.trackPlaceholder}</option>
            {trackList.map((track) => (
              <option key={track.id} value={track.id}>
                {track.name}
              </option>
            ))}
            <option value="maslahat">{t.advice}</option>
          </NativeSelect>
        </Field>
      </div>

      <Field id="ariza-note" label={t.note} optional error={errors.note?.message}>
        <Textarea {...register("note")} {...aria("note")} rows={2} />
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          {t.honeypot}
          <input {...register("extra")} type="text" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
        </label>
      </div>

      <div role="alert">
        {failed && (
          <div className="animate-pop-in rounded-card border-3 border-navy bg-yellow-soft p-5">
            <p className="flex items-center gap-2 font-display text-xl font-semibold">
              <TriangleAlert aria-hidden="true" className="size-6" strokeWidth={2.75} />
              {t.errorTitle}
            </p>
            <p className="mt-1">{result === "limit" ? t.limitText : t.errorText}</p>
            {telegramUrl && (
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center gap-2 font-extrabold underline underline-offset-4"
              >
                <Send aria-hidden="true" className="size-5" />
                {t.telegram}
              </a>
            )}
          </div>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className={buttonClass("navy", "w-full")}>
        {isSubmitting && <LoaderCircle aria-hidden="true" className="size-5 motion-safe:animate-spin" strokeWidth={3} />}
        {isSubmitting ? t.sending : failed ? t.retry : ui.cta}
      </button>
      <p className="text-sm">
        {t.privacy}{" "}
        <Link href="/maxfiylik" className="font-extrabold underline underline-offset-3">
          {t.privacyLink}
        </Link>
      </p>
    </form>
  );
}
