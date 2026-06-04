import i18n from "@/i18n";

export const toFaDigits = (input: string | number | null | undefined): string => {
  const lng = i18n.language;
  if (input === null || input === undefined) return '';
  const s = String(input);
  const mapFa: Record<string, string> = {
    "0": "۰", "1": "۱", "2": "۲", "3": "۳", "4": "۴", "5": "۵", "6": "۶", "7": "۷", "8": "۸", "9": "۹"
  };
  const mapAr: Record<string, string> = {
    "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤", "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩"
  };

  if (lng === "fa") {
    return s.replace(/[0-9]/g, d => mapFa[d]);
  }
  if (lng === "ar") {
    return s.replace(/[0-9]/g, d => mapAr[d]);
  }
  // en / سایر زبان‌ها
  return s;
};

// برای جاهایی که «عدد» داری (نه متن ترکیبی)، از Intl استفاده کن
export const formatLocalizedNumber = (
  value: number,
  opts?: Intl.NumberFormatOptions
): string => {
  // چون نمی‌تونیم هوک بیرون استفاده کنیم، مستقیم از i18next import می‌کنیم
  const lang = (i18n?.language || "en").split("-")[0]; // fallback برای SSR یا runtime
  let locale = "en-US";

  if (lang === "fa") locale = "fa-IR";
  else if (lang === "ar") locale = "ar-SA";

  return new Intl.NumberFormat(locale, opts).format(value);
};

/**
 * تاریخ را بر اساس زبان انتخاب شده (i18n.language) با تقویم مناسب محلی‌سازی و نمایش می‌دهد.
 * تقویم‌ها:
 * - fa (فارسی/شمسی): persian
 * - ar (عربی/هجری قمری): islamic-umalqura
 * - بقیه (میلادی): gregory
 * * @param date - شیء تاریخ (Date object) یا چیزی که بتواند به تاریخ تبدیل شود.
 * @param opts - گزینه‌های اختیاری Intl.DateTimeFormat (مانند day, month, year).
 * @returns - تاریخ محلی‌سازی شده به صورت رشته.
 */
export const formatLocalizedDate = (
  date: Date | string | number,
  opts: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'numeric', // long
    day: 'numeric',
  }
): string => {
  // گرفتن زبان اصلی (بدون کد کشور، مثلاً 'fa' از 'fa-IR')
  const lang = (i18n?.language || "en").split("-")[0];
  let locale = "en-US";
  let calendar: "gregory" | "persian" | "islamic-umalqura" = "gregory";

  // تعیین locale و calendar بر اساس زبان
  if (lang === "fa") {
    locale = "fa-IR";
    calendar = "persian";
  } else if (lang === "ar") {
    // از 'ar-SA' برای نمایش رسمی هجری استفاده می‌شود
    locale = "ar-SA";
    // 'islamic-umalqura' استاندارد تقویم هجری قمری در عربستان سعودی است
    calendar = "islamic-umalqura";
  }
  // اگر زبان دیگری بود (مثلاً en)، locale و calendar همان 'en-US' و 'gregory' باقی می‌مانند

  // ادغام گزینه‌های پیش‌فرض با گزینه تقویم
  const finalOpts: Intl.DateTimeFormatOptions = {
    ...opts,
    calendar: calendar,
  };

  try {
    // تبدیل ورودی به شیء Date
    const dateObject = date instanceof Date ? date : new Date(date);

    // اگر تاریخ معتبر نباشد (Invalid Date)، یک رشته خالی یا یک پیام خطا برمی‌گرداند
    if (isNaN(dateObject.getTime())) {
      return '';
    }

    const result = new Intl.DateTimeFormat(locale, finalOpts).format(dateObject);
    if (lang === 'ar') {
      // حذف پسوند 'هـ' و هر فاصله یا کاراکتر کنترلی جهت (مانند U+200F) قبل از آن
      return result.replace(/[\s\u200E\u200F]?هـ$/, '');
    }

    return result;
  } catch (error) {
    console.error("Error formatting date:", error);
    return ''; // در صورت بروز خطا، یک رشته خالی برمی‌گرداند
  }
};