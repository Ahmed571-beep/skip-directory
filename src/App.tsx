import { useEffect, useMemo, useState } from "react";
import { SearchX, WifiOff } from "lucide-react";
import Header from "./components/Header";
import SearchPanel from "./components/SearchPanel";
import ResultCard from "./components/ResultCard";
import { loadShowrooms } from "./data/repository";
import { applyFilters, buildOptions, emptyFilters, sortResults, type Filters } from "./lib/search";
import type { IndexedShowroom } from "./types";

const PAGE_SIZE = 24;

export default function App() {
  const [data, setData] = useState<IndexedShowroom[] | null>(null);
  const [error, setError] = useState(false);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const load = () => {
    setError(false);
    loadShowrooms().then(setData).catch(() => setError(true));
  };
  useEffect(load, []);

  const options = useMemo(() => buildOptions(data ?? [], filters), [data, filters]);
  const results = useMemo(() => sortResults(applyFilters(data ?? [], filters)), [data, filters]);
  useEffect(() => setVisible(PAGE_SIZE), [filters]);

  return (
    <div className="min-h-screen">
      <Header total={data?.length ?? null} />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <SearchPanel filters={filters} options={options} onChange={setFilters} />

        <div className="mt-8" aria-live="polite">
          {error ? (
            <State icon={<WifiOff className="h-8 w-8" />} title="تعذّر تحميل البيانات">
              <button onClick={load} className="mt-4 h-11 rounded-xl bg-navy px-6 font-bold text-white hover:bg-navy-dark">
                إعادة المحاولة
              </button>
            </State>
          ) : !data ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-56 animate-pulse rounded-2xl bg-mist" />
              ))}
            </div>
          ) : results.length === 0 ? (
            <State icon={<SearchX className="h-8 w-8" />} title="لا توجد نتائج مطابقة">
              <p className="mt-1 text-muted">جرّب كلمة أخرى أو غيّر المحافظة.</p>
              <button
                onClick={() => setFilters(emptyFilters)}
                className="mt-4 h-11 rounded-xl bg-mist px-6 font-bold text-navy hover:bg-mist-dark"
              >
                مسح كل الفلاتر
              </button>
            </State>
          ) : (
            <>
              <p className="mb-4 text-sm font-semibold text-muted">
                {results.length.toLocaleString("ar-EG")} نتيجة
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.slice(0, visible).map((r) => (
                  <ResultCard key={r.id} r={r} />
                ))}
              </div>
              {visible < results.length && (
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="h-12 rounded-xl border border-mist-dark bg-mist px-8 font-bold text-navy transition hover:bg-mist-dark"
                  >
                    عرض المزيد ({(results.length - visible).toLocaleString("ar-EG")})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function State({ icon, title, children }: { icon: React.ReactNode; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-mist-dark bg-white px-6 py-14 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-mist text-navy">{icon}</div>
      <h2 className="mt-4 text-xl font-bold text-navy">{title}</h2>
      {children}
    </div>
  );
}
