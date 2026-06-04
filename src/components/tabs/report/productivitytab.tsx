import FarmDetailsCard from '@/components/low-level/farmdetailscard';
import { Bar } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';
import { LuMapPin } from 'react-icons/lu';

const farmData = [
    { id: 1, name: "Farm 1", area_value: 50, area_unit: "hectares", product_value: 4200, product_unit: "kg", efficiency_percent: 84 },
    { id: 2, name: "Farm 2", area_value: 35, area_unit: "hectares", product_value: 3100, product_unit: "kg", efficiency_percent: 89 },
    { id: 3, name: "Farm 3", area_value: 65, area_unit: "hectares", product_value: 5800, product_unit: "kg", efficiency_percent: 91 },
    { id: 4, name: "Farm 4", area_value: 40, area_unit: "hectares", product_value: 3600, product_unit: "kg", efficiency_percent: 85 }
];

const farmLabels = ["Farm 1", "Farm 2", "Farm 3", "Farm 4"];

export const farmBarData = {
  labels: farmLabels,
  datasets: [
    {
      label: "Product (kg)",
      data: [4200, 3100, 5800, 3600],
      backgroundColor: "rgba(136, 132, 216, 0.7)",
      borderColor: "rgb(136, 132, 216)",
      borderWidth: 1,
      yAxisID: "y",
    },
    {
      label: "Efficiency (%)",
      data: [84, 89, 91, 85],
      backgroundColor: "rgba(130, 202, 157, 0.7)",
      borderColor: "rgb(130, 202, 157)",
      borderWidth: 1,
      yAxisID: "y1",
    },
  ],
};

export default function Productivitytab() {
    const { t, i18n } = useTranslation();

    const isRTL = i18n.language !== "en";

    const groupedBarOptions: any = { // نام آبجکت را به Grouped تغییر دادم
        responsive: true,
        locale: i18n.language === "fa" ? 'fa-IR' : i18n.language === "ar" ? "ar-SA" : "en-US",
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                rtl: isRTL,
            },
            tooltip: {
                // 💡 این بخش باعث می‌شود هاور هر دو دیتاست را نشان دهد (رفتار پیش‌فرض)
                mode: 'index',
                intersect: false,
            }
        },
        scales: {
            x: {
                // ❌ حذف stacked: true
                stacked: false,
                ticks: {
                    color: "#999",
                },
                title: {
                    color: "#999",
                    display: true,
                    rtl: isRTL,
                }
            },
            y: { // محور Y سمت راست (محصول)
                // ❌ حذف stacked: true
                stacked: false,
                type: 'linear',
                display: true,
                position: 'left', // نمایش محور محصول در سمت راست
                beginAtZero: true,
                ticks: {
                    color: "#999",
                },
                title: {
                    color: "#999",
                    display: true,
                    text: 'محصول (کیلوگرم)',
                    rtl: isRTL,
                }
            },
            y1: { // 💡 محور Y جدید سمت چپ (بهره‌وری)
                // ❌ حذف stacked: true
                stacked: false,
                type: 'linear',
                display: true,
                position: 'right', // نمایش محور بهره‌وری در سمت چپ
                beginAtZero: true,
                grid: {
                    drawOnChartArea: false, // خطوط شبکه برای این محور را رسم نکن
                },
                ticks: {
                    color: "#999",
                },
                title: {
                    color: "#999",
                    display: true,
                    text: 'بهره‌ وری (%)',
                    rtl: isRTL,
                },
                min: 0,
                max: 100 // بهره‌وری حداکثر 100 است
            }
        },
    };

    return (
        <div className='w-full'>
            <div className='w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5'>
                <p className='text-sm md:text-[1rem] mb-5 w-full text-start flex gap-1 text-fg'><LuMapPin /> {t("analytics.farms_performance")}</p>
                <div className='grid lg:grid-cols-4 grid-cols-1 md:grid-cols-2 gap-5 w-full'>
                    {farmData.map((farm, i) => (
                        <FarmDetailsCard key={i} farm={farm} />
                    ))}
                </div>
            </div>

            <div className='w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5 mt-5'>
                <p className='text-sm md:text-[1rem] w-full text-start text-fg'>{t("analytics.farms_performance_compare")}</p>

                <div className="h-[400px]">
                    <Bar data={farmBarData} options={groupedBarOptions} />
                </div>
            </div>
        </div>
    )
}
