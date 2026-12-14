export interface Showroom {
  id: number;
  source: string | null;
  customer_code: string | null;
  name_en: string | null;
  name_ar: string | null;
  phone: string | null;
  governorate: string | null;
  governorate_raw: string | null;
  city: string | null;
  area: string | null;
  address: string | null;
  contact_name: string | null;
  contact_phone: string | null;
}

/** A showroom plus values precomputed once for fast search and display. */
export interface IndexedShowroom extends Showroom {
  title: string;
  phones: string[];
  haystack: string;
  phoneDigits: string;
}
