import { ChevronDown } from "lucide-react";
import type { Option } from "../lib/search";

interface Props {
  label: string;
  placeholder: string;
  value: string;
  options: Option[];
  disabled?: boolean;
  onChange: (v: string) => void;
}

export default function Select({ label, placeholder, value, options, disabled, onChange }: Props) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-navy">{label}</span>
      <span className="relative block">
        <select
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-mist-dark bg-white pe-4 ps-10 text-base text-ink transition hover:border-navy/40 focus:border-navy disabled:cursor-not-allowed disabled:bg-mist/60 disabled:text-muted"
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label} ({o.count.toLocaleString("ar-EG")})
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
      </span>
    </label>
  );
}
