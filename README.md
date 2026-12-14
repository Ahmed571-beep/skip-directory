# سكيب للدهانات – دليل المعارض والموزعين

React + TypeScript + Tailwind v4 (Vite). واجهة عربية RTL بخط Cairo، قراءة فقط.

## التشغيل
    npm install
    npm run dev

بدون إعداد Supabase يقرأ التطبيق من `public/data/showrooms.json`.

## ربط Supabase (قاعدة بيانات مركزية)
1. أنشئ مشروعًا، ثم نفّذ `supabase/schema.sql` ثم `supabase/seed.sql` في SQL Editor.
2. انسخ `.env.example` إلى `.env` وضع `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY` (مفتاح anon فقط).
3. سياسات RLS تسمح بـ SELECT فقط؛ لا يوجد إدراج/تعديل/حذف للزوار.

## تحديث البيانات
    python3 scripts/build_data.py path/to/file.xlsx
يولّد JSON و seed.sql. العناوين تُنسخ كما هي دون تعديل، ولا تُقرأ الإحداثيات.
