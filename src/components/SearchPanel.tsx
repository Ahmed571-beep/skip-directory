import { Search, X, RotateCcw } from "lucide-react";
import Select from "./Select";
import { emptyFilters, type Filters, type Option } from "../lib/search";

interface Props {
  filters: Filters;
  options: { governorates: Option[]; cities: Option[]; areas: Option[] };
  onChange: (f: Filters) => void;
}

export default function SearchPanel({ filters, options, onChange }: Props) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const dirty = filters.query || filters.governorate || filters.city || filters.area;

  return (
    <section
      aria-label="البحث"
      className="relative -mt-16 rounded-2xl border border-mist-dark bg-mist p-4 shadow-[0_10px_30px_-12px_rgba(30,58,95,0.35)] sm:-mt-20 sm:p-6"
    >
      <div className="relative">
        <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy" aria-hidden />
        <input
          type="search"
          inputMode="search"
          value={filters.query}
          onChange={(e) => set({ query: e.target.value })}
          placeholder="ابحث بالاسم أو العنوان أو الهاتف…"
          aria-label="بحث"
          className="h-14 w-full rounded-xl border border-mist-dark bg-white pe-12 ps-12 text-base text-ink shadow-sm placeholder:text-muted/80 focus:border-navy sm:text-lg [&::-webkit-search-cancel-button]:hidden"
        />
        {filters.query && (
          <button
            type="button"
            onClick={() => set({ query: "" })}
            aria-label="مسح البحث"
            className="absolute end-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-mist hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="col-span-2 sm:col-span-1">
        <Select
          label="المحافظة"
          placeholder="كل المحافظات"
          value={filters.governorate}
          options={options.governorates}
          onChange={(v) => set({ governorate: v, city: "", area: "" })}
        />
        </div>
        <Select
          label="المدينة"
          placeholder={filters.governorate && !options.cities.length ? "لا توجد مدن مسجلة" : "كل المدن"}
          value={filters.city}
          options={options.cities}
          disabled={!filters.governorate || !options.cities.length}
          onChange={(v) => set({ city: v, area: "" })}
        />
        <Select
          label="المنطقة"
          placeholder={filters.governorate && !options.areas.length ? "لا توجد مناطق مسجلة" : "كل المناطق"}
          value={filters.area}
          options={options.areas}
          disabled={!filters.governorate || !options.areas.length}
          onChange={(v) => set({ area: v })}
        />
      </div>

      {dirty && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => onChange(emptyFilters)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-navy transition hover:bg-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            إعادة ضبط
          </button>
        </div>
      )}
    </section>
  );
}
