export interface PageTemplate {
  id: string;
  title: string;
  description: string;
  html: string;
}

export const pageTemplates: PageTemplate[] = [
  {
    id: 'startup-landing',
    title: 'صفحه فرود استارتاپ (پیش‌فرض)',
    description: 'شامل منوی ناوبری، بخش قهرمان (Hero)، کارت‌های امکانات ۳ ستونه، بنر فراخوان و فوتر.',
    html: `
      <header style="width:100%;background-color:#ffffff;border-bottom:1px solid #e2e8f0;padding:16px 24px;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
          <div style="font-size:20px;font-weight:800;color:#4f46e5;">استودیو وب</div>
          <nav style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;">
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">خانه</a>
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">امکانات</a>
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">تعرفه‌ها</a>
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">تماس با ما</a>
          </nav>
          <a href="#" style="padding:10px 20px;background-color:#4f46e5;color:#ffffff;border-radius:8px;text-decoration:none;font-size:14px;font-weight:600;">شروع کنید</a>
        </div>
      </header>
      <section style="width:100%;padding:80px 24px;background-image:linear-gradient(135deg,#eef2ff,#f8fafc);text-align:center;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:820px;margin:0 auto;">
          <span style="display:inline-block;padding:6px 16px;background-color:#e0e7ff;color:#4338ca;border-radius:999px;font-size:13px;font-weight:600;margin-bottom:16px;">ساخته شده با سایت‌ساز بصری</span>
          <h1 style="font-size:42px;font-weight:800;color:#0f172a;margin:0 0 18px 0;line-height:1.3;">وب‌سایت خود را بدون کدنویسی طراحی کنید</h1>
          <p style="font-size:17px;color:#475569;line-height:1.8;margin:0 0 28px 0;">تمام المان‌های این صفحه را می‌توانید با کشیدن و رها کردن جابه‌جا کنید، متن‌ها را ویرایش کنید و رنگ، فونت و اندازه آن‌ها را تغییر دهید.</p>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
            <a href="#" style="padding:13px 28px;background-color:#4f46e5;color:#ffffff;border-radius:10px;text-decoration:none;font-size:15px;font-weight:600;">شروع رایگان</a>
            <a href="#" style="padding:13px 28px;background-color:#ffffff;color:#1e293b;border:1px solid #cbd5e1;border-radius:10px;text-decoration:none;font-size:15px;font-weight:600;">مشاهده امکانات</a>
          </div>
        </div>
      </section>
      <section style="width:100%;padding:64px 24px;background-color:#ffffff;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1140px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:24px;">
          <div style="padding:28px;border:1px solid #e2e8f0;border-radius:14px;background-color:#f8fafc;">
            <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">کاملاً ریسپانسیو</h3>
            <p style="font-size:14.5px;color:#64748b;line-height:1.7;margin:0;">با تغییر حالت نمایش در نوار بالا می‌توانید ظاهر سایت را در موبایل، تبلت و دسکتاپ تنظیم کنید.</p>
          </div>
          <div style="padding:28px;border:1px solid #e2e8f0;border-radius:14px;background-color:#f8fafc;">
            <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">تنظیمات کامل استایل</h3>
            <p style="font-size:14.5px;color:#64748b;line-height:1.7;margin:0;">رنگ، فونت، سایز، حاشیه، فاصله و چیدمان هر المان به سادگی از پنل تنظیمات قابل تغییر است.</p>
          </div>
          <div style="padding:28px;border:1px solid #e2e8f0;border-radius:14px;background-color:#f8fafc;">
            <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">خروجی فوری HTML</h3>
            <p style="font-size:14.5px;color:#64748b;line-height:1.7;margin:0;">در پایان طراحی می‌توانید فایل کامل HTML/CSS را دانلود کرده و روی هاست خود قرار دهید.</p>
          </div>
        </div>
      </section>
      <footer style="width:100%;padding:32px 24px;background-color:#0f172a;color:#cbd5e1;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
          <div style="font-size:14px;font-weight:600;color:#ffffff;">© ۲۰۲۵ استودیو وب — تمامی حقوق محفوظ است.</div>
          <div style="display:flex;gap:20px;font-size:14px;">
            <a href="#" style="color:#94a3b8;text-decoration:none;">درباره ما</a>
            <a href="#" style="color:#94a3b8;text-decoration:none;">تماس</a>
          </div>
        </div>
      </footer>
    `,
  },
  {
    id: 'personal-portfolio',
    title: 'معرفی شخصی و پورتفولیو',
    description: 'قالب مینیمال و شیک برای معرفی تخصص، نمونه‌کارها و راه‌های ارتباطی.',
    html: `
      <section style="width:100%;padding:84px 24px;background-color:#0f172a;color:#f8fafc;font-family:'Vazirmatn',sans-serif;text-align:center;">
        <div style="max-width:740px;margin:0 auto;">
          <span style="display:inline-block;padding:6px 14px;background-color:#1e293b;color:#38bdf8;border-radius:999px;font-size:13px;font-weight:600;margin-bottom:16px;">طراح و توسعه‌دهنده وب</span>
          <h1 style="font-size:40px;font-weight:800;margin:0 0 16px 0;">سلام، من محمد هستم</h1>
          <p style="font-size:17px;color:#94a3b8;line-height:1.8;margin:0 0 28px 0;">به طراحی رابط‌های کاربری سریع، زیبا و کاربرپسند علاقه دارم و به کسب‌وکارها کمک می‌کنم حضور موثری در وب داشته باشند.</p>
          <a href="#" style="display:inline-block;padding:12px 28px;background-color:#38bdf8;color:#0f172a;border-radius:10px;text-decoration:none;font-size:15px;font-weight:700;">درخواست همکاری</a>
        </div>
      </section>
      <section style="width:100%;padding:64px 24px;background-color:#ffffff;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1024px;margin:0 auto;">
          <h2 style="font-size:28px;font-weight:800;color:#0f172a;margin:0 0 28px 0;text-align:center;">نمونه‌کارهای منتخب</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;">
            <div style="padding:24px;border-radius:14px;border:1px solid #e2e8f0;background-color:#f8fafc;">
              <h3 style="font-size:18px;font-weight:700;color:#0f172a;margin:0 0 8px 0;">پنل مدیریت فروش</h3>
              <p style="font-size:14px;color:#64748b;margin:0;line-height:1.7;">طراحی داشبورد تحلیلی با تمرکز بر سرعت و تجربه کاربری ساده.</p>
            </div>
            <div style="padding:24px;border-radius:14px;border:1px solid #e2e8f0;background-color:#f8fafc;">
              <h3 style="font-size:18px;font-weight:700;color:#0f172a;margin:0 0 8px 0;">فروشگاه آنلاین مدرن</h3>
              <p style="font-size:14px;color:#64748b;margin:0;line-height:1.7;">پیاده‌سازی صفحه محصول و سبد خرید بهینه‌شده برای موبایل.</p>
            </div>
          </div>
        </div>
      </section>
    `,
  },
  {
    id: 'product-pricing',
    title: 'صفحه محصول و تعرفه‌ها',
    description: 'مناسب معرفی سرویس اشتراکی یا محصول با پلن‌های قیمت‌گذاری.',
    html: `
      <section style="width:100%;padding:68px 24px;background-color:#f8fafc;font-family:'Vazirmatn',sans-serif;text-align:center;">
        <div style="max-width:1040px;margin:0 auto;">
          <h1 style="font-size:36px;font-weight:800;color:#0f172a;margin:0 0 12px 0;">تعرفه‌های شفاف و منصفانه</h1>
          <p style="font-size:16px;color:#64748b;margin:0 0 40px 0;">پلن متناسب با نیاز کسب‌وکار خود را انتخاب کنید.</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:24px;text-align:right;">
            <div style="padding:30px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;">
              <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 8px 0;">پایه</h3>
              <div style="font-size:30px;font-weight:800;color:#4f46e5;margin-bottom:16px;">رایگان</div>
              <p style="font-size:14px;color:#64748b;line-height:1.8;margin:0 0 22px 0;">مناسب برای پروژه‌های شخصی و تست امکانات اولیه سیستم.</p>
              <a href="#" style="display:block;text-align:center;padding:11px;border:1px solid #4f46e5;color:#4f46e5;border-radius:10px;text-decoration:none;font-weight:600;">انتخاب پلن</a>
            </div>
            <div style="padding:30px;background-color:#4f46e5;color:#ffffff;border-radius:16px;box-shadow:0 16px 32px rgba(79,70,229,0.22);">
              <h3 style="font-size:20px;font-weight:700;margin:0 0 8px 0;">حرفه‌ای</h3>
              <div style="font-size:30px;font-weight:800;margin-bottom:16px;">۲۹۰ هزار تومان</div>
              <p style="font-size:14px;color:#e0e7ff;line-height:1.8;margin:0 0 22px 0;">امکانات کامل، پشتیبانی اختصاصی و خروجی نامحدود پروژه.</p>
              <a href="#" style="display:block;text-align:center;padding:11px;background-color:#ffffff;color:#4f46e5;border-radius:10px;text-decoration:none;font-weight:700;">شروع پلن حرفه‌ای</a>
            </div>
          </div>
        </div>
      </section>
    `,
  },
  {
    id: 'blank',
    title: 'صفحه خالی (شروع از صفر)',
    description: 'یک بوم خالی برای اینکه تمام بخش‌ها و المان‌ها را از صفر بسازید.',
    html: `<section style="padding:60px 24px;text-align:center;font-family:'Vazirmatn',sans-serif;"><h2 style="font-size:28px;color:#0f172a;">المان‌ها را از پنل سمت چپ به اینجا بکشید</h2><p style="color:#64748b;">می‌توانید دکمه، متن، ستون‌بندی، فرم و بخش‌های آماده اضافه کنید.</p></section>`,
  },
];
