import { useState } from "react";
import { Check, Copy, MapPin, Phone, User } from "lucide-react";
import type { IndexedShowroom } from "../types";
import { UNSPECIFIED_LABEL } from "../lib/search";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export default function ResultCard({ r }: { r: IndexedShowroom }) {
  const [copied, setCopied] = useState(false);
  const tags = [r.governorate ?? UNSPECIFIED_LABEL, r.city, r.area].filter(Boolean) as string[];

  const onCopy = async () => {
    if (!r.address) return;
    if (await copyText(r.address)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(30,58,95,0.04)] transition hover:border-navy/30 hover:shadow-[0_8px_24px_-12px_rgba(30,58,95,0.3)]">
      <h3 className="text-lg font-bold leading-snug text-navy">{r.title}</h3>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {tags.map((t, i) => (
          <span
            key={i}
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              i === 0 ? "bg-navy text-white" : "bg-mist text-navy"
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-start gap-2.5 text-[15px] leading-relaxed text-ink">
        <MapPin className="mt-1 h-4 w-4 shrink-0 text-navy/60" aria-hidden />
        <p className="min-w-0 break-words">{r.address ?? <span className="text-muted">العنوان غير متوفر</span>}</p>
      </div>

      {r.contact_name && (
        <div className="mt-2 flex items-center gap-2.5 text-[15px] text-ink">
          <User className="h-4 w-4 shrink-0 text-navy/60" aria-hidden />
          <span>المسؤول: {r.contact_name}</span>
        </div>
      )}

      <div className="mb-5 mt-2 flex items-center gap-2.5 text-[15px] text-ink">
        <Phone className="h-4 w-4 shrink-0 text-navy/60" aria-hidden />
        {r.phones.length ? (
          <span dir="ltr" className="font-semibold tracking-wide tabular-nums">
            {r.phones.join("  ·  ")}
          </span>
        ) : (
          <span className="text-muted">رقم الهاتف غير متوفر</span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-4">
        {r.phones.length ? (
          r.phones.map((p, i) => (
            <a
              key={p}
              href={`tel:${p}`}
              className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-4 text-base font-bold text-white transition hover:bg-navy-dark active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {r.phones.length > 1 ? `اتصال ${i + 1}` : "اتصال"}
            </a>
          ))
        ) : (
          <span className="inline-flex h-11 flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-mist px-4 text-base font-bold text-muted">
            <Phone className="h-4 w-4" aria-hidden />
            اتصال
          </span>
        )}
        <button
          type="button"
          onClick={onCopy}
          disabled={!r.address}
          className={`inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border px-4 text-base font-bold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
            copied
              ? "border-emerald-600 bg-emerald-50 text-emerald-700"
              : "border-mist-dark bg-mist text-navy hover:bg-mist-dark"
          }`}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          <span aria-live="polite">{copied ? "تم النسخ" : "نسخ العنوان"}</span>
        </button>
      </div>
    </article>
  );
}
