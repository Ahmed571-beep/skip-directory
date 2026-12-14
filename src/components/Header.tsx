export default function Header({ total }: { total: number | null }) {
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 sm:pb-28 sm:pt-10">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-xl font-extrabold ring-1 ring-white/20">
            S
          </div>
          <div className="leading-tight">
            <p className="text-lg font-bold">سكيب للدهانات</p>
            <p className="text-sm text-white/70">Skip Paints</p>
          </div>
        </div>
        <h1 className="mt-8 text-3xl font-extrabold leading-snug sm:text-4xl">دليل المعارض والموزعين</h1>
        <p className="mt-2 max-w-xl text-base text-white/80">
          ابحث بالمحافظة أو المدينة أو المنطقة أو اسم المعرض أو الموزع أو العنوان أو رقم الهاتف.
          {total !== null && <span className="mr-1 whitespace-nowrap">({total.toLocaleString("ar-EG")} سجل)</span>}
        </p>
      </div>
    </header>
  );
}
