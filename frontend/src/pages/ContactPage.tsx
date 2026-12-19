import {
  Clock,
  Facebook,
  GraduationCap,
  ArrowLeft,
  Send,
  Twitter,
  Youtube,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SHEIKHS_DATA } from "../data/sheikhs";
import PageBanner from "../components/PageBanner";
import { galleryPhotos } from "../data/gallery";

export default function ContactPage() {
  const teacher = SHEIKHS_DATA[0];
  const channels = [
    { name: "فيسبوك", url: teacher.socialMedia?.facebook, icon: Facebook },
    { name: "تويتر", url: teacher.socialMedia?.twitter, icon: Twitter },
    { name: "يوتيوب", url: teacher.socialMedia?.youtube, icon: Youtube },
  ];

  const library = galleryPhotos[2];

  return (
    <div className="inner-page">
      <PageBanner
        title="اتصل بنا"
        label="مكناس، المغرب"
        intro="أوقات العمل وقنوات التواصل مع معهد الرحمة بمكناس."
        photo={{ src: library.original, alt: library.alt, position: "50% 23%" }}
      />
      <div className="site-width page-content contact-layout">
        <section aria-labelledby="message-heading" className="surface">
          <h2 id="message-heading"><Send />أرسل لنا رسالة</h2>
          <form className="message-form" onSubmit={(event) => event.preventDefault()}>
            <div>
              <label htmlFor="name">
                الاسم الكامل
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                required
                placeholder="أدخل اسمك الكامل"
              />
            </div>

            <div>
              <label htmlFor="email">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                dir="ltr"
                required
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label htmlFor="phone">
                رقم الهاتف (اختياري)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                dir="ltr"
                placeholder="+123 456 789"
              />
            </div>

            <div>
              <label htmlFor="subject">
                الموضوع
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                placeholder="موضوع الرسالة"
              />
            </div>

            <div>
              <label htmlFor="message">
                الرسالة
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            <button type="submit" className="page-button" disabled aria-describedby="message-status">
              <Send size={19} />إرسال الرسالة
            </button>
            <p id="message-status">هذا النموذج للمعاينة فقط. إرسال الرسائل غير متاح حالياً.</p>
          </form>
        </section>
        <div className="contact-info">
          <section className="surface">
            <h2><Clock />أوقات العمل</h2>
            <dl className="opening-hours">
              <div><dt>السبت - الخميس</dt><dd>9:00 ص - 9:00 م</dd></div>
              <div><dt>الجمعة</dt><dd>2:00 م - 9:00 م</dd></div>
              <div><dt>عطلة نهاية الأسبوع</dt><dd>مغلق</dd></div>
            </dl>
          </section>

          <section className="channel-panel">
            <h2>تابعنا على مواقع التواصل</h2>
            <p>تابعوا دروس الشيخ {teacher.name} وأخبار المجالس العلمية على قنواته.</p>
            <div className="social-row">
              {channels.map(({ name, url, icon: Icon }) =>
                url ? <a key={name} href={url} aria-label={name}><Icon /></a> : null,
              )}
            </div>
          </section>

          <section className="surface">
            <h2><GraduationCap />الاستفسار عن الدراسة</h2>
            <p>تُسحب استمارة التسجيل وتُقدّم الوثائق في مقر المعهد.</p>
            <Link className="text-link" to="/enrollment">دليل التسجيل <ArrowLeft /></Link>
          </section>
        </div>
      </div>
    </div>
  );
}
