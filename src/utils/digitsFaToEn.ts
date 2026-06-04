export function digitsFaToEn(value: string): string {
  if (!value) return value;

  const faDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arDigits = '٠١٢٣٤٥٦٧٨٩';

  return value.replace(/[۰-۹]/g, (d) =>
    faDigits.indexOf(d).toString()
  ).replace(/[٠-٩]/g, (d) =>
    arDigits.indexOf(d).toString()
  );
}
