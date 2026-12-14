import { collator, normalize } from "./arabic";
import type { IndexedShowroom } from "../types";

export interface Filters {
  query: string;
  governorate: string;
  city: string;
  area: string;
}

export const UNSPECIFIED = "__none__";
export const UNSPECIFIED_LABEL = "غير محدد";

export const emptyFilters: Filters = { query: "", governorate: "", city: "", area: "" };

const govKey = (r: IndexedShowroom) => r.governorate ?? UNSPECIFIED;

export function applyFilters(all: IndexedShowroom[], f: Filters): IndexedShowroom[] {
  const q = normalize(f.query);
  const tokens = q.split(" ").filter(Boolean);
  const qDigits = q.replace(/\D/g, "").replace(/^0/, "");
  const phoneQuery = qDigits.length >= 3 && qDigits.length >= q.replace(/\s/g, "").length - 1;

  return all.filter((r) => {
    if (f.governorate && govKey(r) !== f.governorate) return false;
    if (f.city && r.city !== f.city) return false;
    if (f.area && r.area !== f.area) return false;
    if (!tokens.length) return true;
    if (phoneQuery && r.phoneDigits.includes(qDigits)) return true;
    return tokens.every((t) => r.haystack.includes(t));
  });
}

export interface Option {
  value: string;
  label: string;
  count: number;
}

function toOptions(map: Map<string, number>, labelOf: (v: string) => string = (v) => v): Option[] {
  return [...map.entries()]
    .map(([value, count]) => ({ value, label: labelOf(value), count }))
    .sort((a, b) =>
      a.value === UNSPECIFIED ? 1 : b.value === UNSPECIFIED ? -1 : collator.compare(a.label, b.label),
    );
}

function tally(rows: IndexedShowroom[], key: (r: IndexedShowroom) => string | null) {
  const m = new Map<string, number>();
  for (const r of rows) {
    const k = key(r);
    if (k) m.set(k, (m.get(k) ?? 0) + 1);
  }
  return m;
}

export function buildOptions(all: IndexedShowroom[], f: Filters) {
  const governorates = toOptions(tally(all, govKey), (v) => (v === UNSPECIFIED ? UNSPECIFIED_LABEL : v));
  const inGov = f.governorate ? all.filter((r) => govKey(r) === f.governorate) : [];
  const cities = toOptions(tally(inGov, (r) => r.city));
  const inCity = f.city ? inGov.filter((r) => r.city === f.city) : inGov;
  const areas = toOptions(tally(inCity, (r) => r.area));
  return { governorates, cities, areas };
}

export function sortResults(rows: IndexedShowroom[]): IndexedShowroom[] {
  return [...rows].sort(
    (a, b) =>
      (a.governorate ? 0 : 1) - (b.governorate ? 0 : 1) ||
      collator.compare(a.governorate ?? "", b.governorate ?? "") ||
      collator.compare(a.title, b.title),
  );
}
