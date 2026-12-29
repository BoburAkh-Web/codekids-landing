import { z } from "zod";
import { trackIds } from "@/content/tracks";
import { ui } from "@/content/ui";
import { isFullPhone } from "./phone";

const e = ui.form.errors;

export const leadTracks = [...trackIds, "maslahat"] as const;
export type LeadTrack = (typeof leadTracks)[number];

/** Brauzer va server bitta sxema bilan tekshiradi. */
export const leadSchema = z.object({
  name: z.string().trim().min(2, e.name).max(60, e.nameLong),
  phone: z.string().max(40, e.phone).refine(isFullPhone, e.phone),
  age: z.string().regex(/^([7-9]|1[0-8])$/, e.age),
  track: z.string().pipe(z.enum(leadTracks, e.track)),
  note: z.string().trim().max(500, e.note),
  /** Honeypot: odam ko‘rmaydi, bot to‘ldiradi */
  extra: z.string().max(200),
});

export type LeadInput = z.input<typeof leadSchema>;
export type LeadValues = z.output<typeof leadSchema>;
export type LeadResponse = { ok: true } | { ok: false; reason: "invalid" | "limit" | "unavailable" };
