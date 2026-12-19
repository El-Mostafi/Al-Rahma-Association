import useReducedMotion from "../hooks/useReducedMotion";
import { ArrowLeft, Eye, Target } from "lucide-react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import PhotoGallery from "../components/PhotoGallery";
import TeacherPortrait from "../components/TeacherPortrait";
import { galleryPhotos } from "../data/gallery";
import { SHEIKHS_DATA } from "../data/sheikhs";

export default function AboutPage() {
  const reduced = useReducedMotion();
  const group = galleryPhotos[0];

  return (
    <div className="inner-page">
      <PageBanner
        label="معهد الرحمة بمكناس"
        title="منارة علمية ودعوية في خدمة الإسلام والمسلمين"
        intro="دروس القرآن والحديث والفقه واللغة العربية على أيدي مشايخ المعهد."
        framed
        photo={{ src: group.original, alt: group.alt }}
      >
        <div className="hero-actions">
          <Link to="/enrollment">انضم إلينا الآن <ArrowLeft /></Link>
          <Link to="/contact">تواصل معنا</Link>
        </div>
      </PageBanner>

      <div className="site-width page-content">
        <section className="about-intro">
          <div>
            <h2 className="page-heading">عن معهد الرحمة</h2>
            <p>
              يُعنى معهد الرحمة بمكناس بالتعليم الشرعي والدعوة، ويجتمع فيه
              الطلبة لقراءة القرآن ودراسة الحديث والفقه واللغة العربية.
            </p>
            <p>
              يشرف الشيخ {SHEIKHS_DATA[0].name} على الدروس العلمية. منها مجالس
              مفتوحة للجميع ودروس خاصة لطلبة العلم.
            </p>
            <Link className="text-link" to="/schedule">
              الاطلاع على مواعيد الدروس <ArrowLeft />
            </Link>
          </div>
          <div className="about-values">
            <div>
              <Eye aria-hidden="true" />
              <h2>رؤيتنا</h2>
              <p>
                أن يتعلّم الطالب أصول دينه، ويجمع بين العلم والعمل، وينقل ما
                تعلّمه إلى أسرته ومجتمعه.
              </p>
            </div>
            <div>
              <Target aria-hidden="true" />
              <h2>رسالتنا</h2>
              <p>
                تعليم كتاب الله وسنة رسوله ﷺ في حلقات التحفيظ ومجالس قراءة
                المتون والدورات العلمية.
              </p>
            </div>
          </div>
        </section>

        <PhotoGallery />

        <section>
          <div className="section-heading">
            <h2>مشايخ المعهد</h2>
            <Link to="/sheikhs">جميع المشايخ <ArrowLeft /></Link>
          </div>
          <div className="pair-grid">
            {SHEIKHS_DATA.map((teacher) => (
              <Link key={teacher.id} viewTransition={!reduced} to={`/sheikhs/${teacher.id}`} className="surface teacher-link">
                <TeacherPortrait teacher={teacher} />
                <div>
                  <h3>الشيخ {teacher.name}</h3>
                  <p>{teacher.title}</p>
                </div>
                <ArrowLeft aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
