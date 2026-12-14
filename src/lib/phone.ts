/**
 * Source phones often lost their leading zero (Excel numbers) and some cells hold
 * two numbers. We only ever *display* numbers that can actually be dialled.
 */
export function parsePhones(raw: string | null | undefined): string[] {
  if (!raw) return [];
  const out: string[] = [];
  for (const part of raw.split(/[-/،,؛;]|\s{2,}/)) {
    let digits = part.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[oO]/g, "0");
    digits = digits.replace(/[^\d+]/g, "");
    if (digits.startsWith("+20")) digits = "0" + digits.slice(3);
    else if (digits.startsWith("0020")) digits = "0" + digits.slice(4);
    const n = digits.replace(/\D/g, "");
    if (n.length < 8 || n.length > 11) continue;
    out.push(n.startsWith("0") ? n : "0" + n);
  }
  return [...new Set(out)];
}
