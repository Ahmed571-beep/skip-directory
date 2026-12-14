import { supabase } from "../lib/supabase";
import { normalize } from "../lib/arabic";
import { parsePhones } from "../lib/phone";
import type { IndexedShowroom, Showroom } from "../types";

const PAGE = 1000;

async function fetchFromSupabase(): Promise<Showroom[]> {
  const rows: Showroom[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase!
      .from("showrooms")
      .select("*")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...(data as Showroom[]));
    if (!data || data.length < PAGE) break;
  }
  return rows;
}

async function fetchFromJson(): Promise<Showroom[]> {
  const res = await fetch(`${import.meta.env.BASE_URL}data/showrooms.json`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function index(r: Showroom): IndexedShowroom {
  const phones = parsePhones(r.phone);
  const allPhones = [...phones, ...parsePhones(r.contact_phone)];
  return {
    ...r,
    title: r.name_ar || r.name_en || "بدون اسم",
    phones,
    phoneDigits: allPhones.map((p) => p.replace(/^0/, "")).join(" "),
    haystack: normalize(
      [r.name_ar, r.name_en, r.contact_name, r.governorate, r.governorate_raw, r.city, r.area, r.address]
        .filter(Boolean)
        .join(" | "),
    ),
  };
}

export async function loadShowrooms(): Promise<IndexedShowroom[]> {
  const rows = supabase ? await fetchFromSupabase() : await fetchFromJson();
  return rows.map(index);
}
