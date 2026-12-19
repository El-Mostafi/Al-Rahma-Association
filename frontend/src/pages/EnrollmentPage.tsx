import quran from "../images/covers/quran-blue.webp";
import meeting from "../images/gallery/library-meeting.webp";
import {
  ArrowLeft, Award, CheckCircle, ChevronDown, Clock, FileText,
} from "lucide-react";
import PageBanner from "../components/PageBanner";
import quranGold from "../images/covers/quran-gold.webp";
import { Link } from "react-router-dom";

export default function EnrollmentPage() {
  const programs = [
    {
      id: "quran-kids",
      image: quran,
      imageAlt: "مصحف بغلاف أزرق",
      title: "برنامج تحفيظ القرآن الكريم للأطفال",
      description:
        "برنامج متكامل لتحفيظ القرآن الكريم وتعليم أحكام التجويد للأطفال من سن 6 إلى 15 سنة",
      ageRange: "من 6 إلى 15 سنة",
      duration: "طوال العام الدراسي",
      schedule: "يومياً من السبت إلى الخميس",
      conditions: [
        "أن يكون الطالب في الفئة العمرية المحددة (6-15 سنة)",
        "الالتزام بالحضور المنتظم في الأوقات المحددة",
        "احترام معلمي القرآن والالتزام بتعليماتهم",
        "الحفاظ على نظافة المصحف الشريف والأدوات المخصصة",
        "موافقة ولي الأمر على شروط البرنامج",
      ],
      documents: [
        "صورة من بطاقة الهوية أو شهادة الميلاد",
        "صورة شخصية حديثة للطالب",
        "نموذج طلب التسجيل معبأ بالكامل (يتم توفيره من المعهد)",
        "إقرار من ولي الأمر بالموافقة على الشروط والأحكام",
        "شهادة طبية تثبت خلو الطالب من الأمراض المعدية",
      ],
      benefits: [
        "تعليم القرآن الكريم بالتلقي المباشر من معلمين متخصصين",
        "تعلم أحكام التجويد والتلاوة الصحيحة",
        "حلقات تحفيظ بمجموعات صغيرة لضمان الجودة",
        "مسابقات دورية وجوائز تحفيزية",
        "متابعة فردية لكل طالب وتقييم مستمر",
        "شهادات تقدير للطلاب المتميزين",
      ],
    },
    {
      id: "sharia-youth",
      image: meeting,
      imageAlt: "لقاء أمام رفوف الكتب",
      title: "برنامج العلم الشرعي للشباب",
      description:
        "برنامج علمي شامل لتعليم العلوم الشرعية من فقه وحديث وعقيدة وتفسير للشباب من سن 16 سنة فما فوق",
      ageRange: "من 16 سنة فما فوق",
      duration: "دورات فصلية (3-6 أشهر)",
      schedule: "مساءً بعد صلاة المغرب والعشاء",
      conditions: [
        "أن يكون المتقدم في الفئة العمرية المحددة (16 سنة فما فوق)",
        "الالتزام الكامل بحضور جميع الدروس والمحاضرات",
        "القدرة على القراءة والكتابة بشكل جيد",
        "اجتياز الاختبار التحديدي للمستوى (إن وجد)",
        "الالتزام بالأخلاق الإسلامية والسلوك الحسن",
        "إتمام الدورة بنجاح للحصول على الشهادة",
      ],
      documents: [
        "صورة من بطاقة الهوية الوطنية أو جواز السفر",
        "صورتان شخصيتان حديثتان",
        "نموذج طلب التسجيل معبأ بالكامل",
        "المؤهل الدراسي (شهادة آخر مرحلة دراسية)",
        "إقرار بالالتزام بشروط البرنامج وأنظمته",
        "رسالة تعريفية توضح دوافع الانضمام (اختياري)",
      ],
      benefits: [
        "دراسة العلوم الشرعية على أيدي مشايخ متخصصين",
        "منهج علمي متدرج ومنظم في جميع العلوم",
        "دروس في الفقه والحديث والعقيدة والتفسير",
        "مكتبة علمية غنية ومراجع متنوعة",
        "شهادة معتمدة عند إتمام البرنامج بنجاح",
        "فرصة للمشاركة في الأنشطة الدعوية والعلمية",
      ],
    },
  ];

  const enrollmentSteps = [
    {
      number: "1",
      title: "اختر البرنامج المناسب",
      description:
        "حدد البرنامج الذي ترغب في التسجيل فيه (تحفيظ القرآن أو العلم الشرعي)",
    },
    {
      number: "2",
      title: "جهز المستندات المطلوبة",
      description:
        "قم بإعداد جميع الوثائق والمستندات المذكورة في متطلبات البرنامج",
    },
    {
      number: "3",
      title: "املأ نموذج التسجيل",
      description: "احصل على نموذج التسجيل من مقر المعهد ثم املأه.",
    },
    {
      number: "4",
      title: "قدم الطلب",
      description: "قدّم استمارة التسجيل والوثائق المطلوبة في مقر المعهد.",
    },
    {
      number: "5",
      title: "المقابلة الشخصية",
      description: "حضور المقابلة الشخصية أو اختبار تحديد المستوى (إن وجد)",
    },
    {
      number: "6",
      title: "القبول والبدء",
      description: "استلام خطاب القبول والبدء في البرنامج في الموعد المحدد",
    },
  ];

  return (
    <div className="inner-page">
      <PageBanner
        title="التسجيل في برامج المعهد"
        label="انضم إلينا"
        intro="اختر البرنامج المناسب، واطّلع على شروطه والوثائق المطلوبة قبل تقديم الطلب في مقر المعهد."
        photo={{ src: quranGold, alt: "مصحف بغلاف مزخرف بالذهب" }}
      />
      <div className="site-width page-content">
        <section>
          <h2 className="page-heading">برامجنا التعليمية</h2>
          <p className="section-intro">اختر البرنامج المناسب لك أو لطفلك</p>
          <div className="pair-grid enrollment-options">
            {programs.map((program) => (
              <article key={program.id} className="surface">
                <div className="lesson-cover">
                  <img src={program.image} alt={program.imageAlt} loading="lazy" />
                  <h3>{program.title}</h3>
                </div>
                <div className="enrollment-info">
                  <p>{program.description}</p>
                  <dl>
                    <div><dt>الفئة العمرية</dt><dd>{program.ageRange}</dd></div>
                    <div><dt>المدة</dt><dd>{program.duration}</dd></div>
                    <div><dt><Clock size={17} />مواعيد الدراسة</dt><dd>{program.schedule}</dd></div>
                  </dl>
                  {[
                    { title: "شروط الالتحاق", icon: CheckCircle, items: program.conditions },
                    { title: "الوثائق المطلوبة", icon: FileText, items: program.documents },
                    { title: "محتوى البرنامج ومزاياه", icon: Award, items: program.benefits },
                  ].map(({ title, icon: Icon, items }) => (
                    <details key={title}>
                      <summary><Icon />{title}<ChevronDown /></summary>
                      <ul className="point-list">
                        {items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </details>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section>
          <h2 className="page-heading">خطوات التسجيل</h2>
          <ol className="enrollment-steps">
            {enrollmentSteps.map((step) => (
              <li key={step.number}>
                <span aria-hidden="true">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <Link className="page-button" to="/contact">التواصل والاستفسار <ArrowLeft size={20} /></Link>
        </section>
      </div>
    </div>
  );
}
