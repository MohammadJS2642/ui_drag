import type { Editor } from 'grapesjs';

export function registerCustomBlocks(editor: Editor) {
  const bm = editor.BlockManager;

  // Ready-to-use Buttons Category
  bm.add('btn-primary', {
    label: 'دکمه اصلی',
    category: 'دکمه‌ها و المان‌ها',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="10" rx="4"/><path d="M8 12h8"/></svg>`,
    content: `<a href="#" style="display:inline-block;padding:12px 26px;background-color:#4f46e5;color:#ffffff;font-family:'Vazirmatn',sans-serif;font-size:15px;font-weight:600;border-radius:10px;text-decoration:none;text-align:center;cursor:pointer;">شروع کنید</a>`,
  });

  bm.add('btn-outline', {
    label: 'دکمه خطی',
    category: 'دکمه‌ها و المان‌ها',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="10" rx="4" stroke-dasharray="3 2"/></svg>`,
    content: `<a href="#" style="display:inline-block;padding:11px 24px;background-color:transparent;color:#4f46e5;border:2px solid #4f46e5;font-family:'Vazirmatn',sans-serif;font-size:15px;font-weight:600;border-radius:10px;text-decoration:none;text-align:center;cursor:pointer;">اطلاعات بیشتر</a>`,
  });

  bm.add('btn-gradient', {
    label: 'دکمه گرادیانت',
    category: 'دکمه‌ها و المان‌ها',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="10" rx="5"/><circle cx="12" cy="12" r="2"/></svg>`,
    content: `<a href="#" style="display:inline-block;padding:13px 28px;background-image:linear-gradient(135deg,#6366f1,#ec4899);color:#ffffff;font-family:'Vazirmatn',sans-serif;font-size:15px;font-weight:700;border-radius:999px;text-decoration:none;text-align:center;box-shadow:0 10px 25px rgba(99,102,241,0.3);">خرید محصول</a>`,
  });

  bm.add('badge-pill', {
    label: 'برچسب (Badge)',
    category: 'دکمه‌ها و المان‌ها',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="9" width="14" height="6" rx="3"/></svg>`,
    content: `<span style="display:inline-block;padding:5px 14px;background-color:#e0e7ff;color:#4338ca;font-family:'Vazirmatn',sans-serif;font-size:13px;font-weight:600;border-radius:999px;">جدید و ویژه</span>`,
  });

  bm.add('heading-fa', {
    label: 'تیتر فارسی',
    category: 'دکمه‌ها و المان‌ها',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4v16M18 4v16M6 12h12"/></svg>`,
    content: `<h2 style="font-family:'Vazirmatn',sans-serif;font-size:32px;font-weight:800;color:#0f172a;margin:0 0 12px 0;line-height:1.3;">عنوان جذاب خود را اینجا بنویسید</h2>`,
  });

  bm.add('paragraph-fa', {
    label: 'پاراگراف متن',
    category: 'دکمه‌ها و المان‌ها',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
    content: `<p style="font-family:'Vazirmatn',sans-serif;font-size:16px;font-weight:400;color:#475569;line-height:1.8;margin:0 0 16px 0;">این یک متن نمونه است که می‌توانید روی آن دو بار کلیک کنید و محتوای دلخواه خود را بنویسید یا رنگ، فونت و اندازه آن را از پنل سمت راست تغییر دهید.</p>`,
  });

  // Ready-to-use Sections Category
  bm.add('navbar-fa', {
    label: 'نوار منو (Navbar)',
    category: 'بخش‌های آماده',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M3 12h18"/></svg>`,
    content: `
      <header style="width:100%;background-color:#ffffff;border-bottom:1px solid #e2e8f0;padding:16px 24px;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
          <div style="font-size:20px;font-weight:800;color:#4f46e5;">برند من</div>
          <nav style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;">
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">خانه</a>
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">امکانات</a>
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">تعرفه‌ها</a>
            <a href="#" style="color:#334155;text-decoration:none;font-size:15px;font-weight:500;">تماس با ما</a>
          </nav>
          <a href="#" style="padding:10px 20px;background-color:#4f46e5;color:#ffffff;border-radius:8px;text-decoration:none;font-size:14px;font-weight:600;">ورود / ثبت‌نام</a>
        </div>
      </header>
    `,
  });

  bm.add('hero-fa', {
    label: 'بخش قهرمان (Hero)',
    category: 'بخش‌های آماده',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M9 13h6"/></svg>`,
    content: `
      <section style="width:100%;padding:72px 24px;background-image:linear-gradient(135deg,#eef2ff,#f8fafc);text-align:center;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:820px;margin:0 auto;">
          <span style="display:inline-block;padding:6px 16px;background-color:#e0e7ff;color:#4338ca;border-radius:999px;font-size:13px;font-weight:600;margin-bottom:16px;">نسل جدید طراحی وب</span>
          <h1 style="font-size:40px;font-weight:800;color:#0f172a;margin:0 0 18px 0;line-height:1.3;">وب‌سایت حرفه‌ای خود را در چند دقیقه بسازید</h1>
          <p style="font-size:17px;color:#475569;line-height:1.8;margin:0 0 28px 0;">بدون نیاز به کدنویسی، المان‌ها را بکشید و رها کنید، رنگ‌ها و فونت‌ها را شخصی‌سازی کنید و خروجی ریسپانسیو تحویل بگیرید.</p>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
            <a href="#" style="padding:13px 28px;background-color:#4f46e5;color:#ffffff;border-radius:10px;text-decoration:none;font-size:15px;font-weight:600;">شروع رایگان</a>
            <a href="#" style="padding:13px 28px;background-color:#ffffff;color:#1e293b;border:1px solid #cbd5e1;border-radius:10px;text-decoration:none;font-size:15px;font-weight:600;">مشاهده دمو</a>
          </div>
        </div>
      </section>
    `,
  });

  bm.add('features-3col', {
    label: 'کارت‌های ۳ ستونه',
    category: 'بخش‌های آماده',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="5" height="14" rx="1"/><rect x="9.5" y="5" width="5" height="14" rx="1"/><rect x="16" y="5" width="5" height="14" rx="1"/></svg>`,
    content: `
      <section style="width:100%;padding:60px 24px;background-color:#ffffff;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1140px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:24px;">
          <div style="padding:28px;border:1px solid #e2e8f0;border-radius:14px;background-color:#f8fafc;">
            <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">طراحی واکنش‌گرا</h3>
            <p style="font-size:14.5px;color:#64748b;line-height:1.7;margin:0;">نمایش بی‌نقص در موبایل، تبلت و دسکتاپ با کنترل کامل روی هر سایز صفحه.</p>
          </div>
          <div style="padding:28px;border:1px solid #e2e8f0;border-radius:14px;background-color:#f8fafc;">
            <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">شخصی‌سازی کامل</h3>
            <p style="font-size:14.5px;color:#64748b;line-height:1.7;margin:0;">تغییر آسان رنگ، فونت، سایز، حاشیه و فاصله‌های تمام المان‌ها به صورت زنده.</p>
          </div>
          <div style="padding:28px;border:1px solid #e2e8f0;border-radius:14px;background-color:#f8fafc;">
            <h3 style="font-size:20px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">خروجی تمیز HTML/CSS</h3>
            <p style="font-size:14.5px;color:#64748b;line-height:1.7;margin:0;">دریافت فایل آماده و سبک برای انتشار مستقیم روی هر هاست و سروری.</p>
          </div>
        </div>
      </section>
    `,
  });

  bm.add('cta-banner', {
    label: 'بنر فراخوان (CTA)',
    category: 'بخش‌های آماده',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M8 12h8"/></svg>`,
    content: `
      <section style="width:100%;padding:48px 24px;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1040px;margin:0 auto;padding:42px 32px;border-radius:18px;background-image:linear-gradient(135deg,#4f46e5,#7c3aed);color:#ffffff;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px;">
          <div>
            <h2 style="font-size:26px;font-weight:800;margin:0 0 8px 0;">آماده ساخت وب‌سایت رویایی خود هستید؟</h2>
            <p style="font-size:15px;color:#e0e7ff;margin:0;">همین الان المان‌ها را جابه‌جا کنید و نتیجه را ببینید.</p>
          </div>
          <a href="#" style="padding:12px 26px;background-color:#ffffff;color:#4f46e5;border-radius:10px;text-decoration:none;font-size:15px;font-weight:700;">شروع طراحی</a>
        </div>
      </section>
    `,
  });

  bm.add('footer-fa', {
    label: 'فوتر (Footer)',
    category: 'بخش‌های آماده',
    media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="15" width="18" height="5" rx="1"/><path d="M3 11h18"/></svg>`,
    content: `
      <footer style="width:100%;padding:36px 24px;background-color:#0f172a;color:#cbd5e1;font-family:'Vazirmatn',sans-serif;">
        <div style="max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
          <div style="font-size:15px;font-weight:600;color:#ffffff;">© ۲۰۲۵ تمامی حقوق محفوظ است.</div>
          <div style="display:flex;gap:20px;font-size:14px;">
            <a href="#" style="color:#94a3b8;text-decoration:none;">قوانین و مقررات</a>
            <a href="#" style="color:#94a3b8;text-decoration:none;">حریم خصوصی</a>
            <a href="#" style="color:#94a3b8;text-decoration:none;">پشتیبانی</a>
          </div>
        </div>
      </footer>
    `,
  });
}
