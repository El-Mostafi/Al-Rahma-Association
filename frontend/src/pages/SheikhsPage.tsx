import useReducedMotion from "../hooks/useReducedMotion";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, CalendarDays, Users } from "lucide-react";
import PageBanner from "../components/PageBanner";
import TeacherPortrait from "../components/TeacherPortrait";
import { SHEIKHS_DATA } from "../data/sheikhs";
import shelves from "../images/covers/bookshelves.webp";

export default function SheikhsPage() {
  const reduced = useReducedMotion();
  return (
    <div className="inner-page">
      <PageBanner
        title="دعاة المعهد ومشايخه"
        intro="تعرّف على مشايخ المعهد ودروسهم في القرآن والعلوم الشرعية."
        photo={{ src: shelves, alt: "رفوف الكتب في المكتبة" }}
      />
      <div className="site-width page-content pair-grid teacher-directory">
        {SHEIKHS_DATA.map((sheikh) => (
          <article key={sheikh.id} className="surface teacher-entry">
            <div className="teacher-intro">
              <TeacherPortrait teacher={sheikh} />
              <div>
                <p className="section-label">{sheikh.title}</p>
                <h2>الشيخ {sheikh.name}</h2>
              </div>
            </div>
            <p>{sheikh.bio}</p>
            <div className="teacher-totals">
              <span><CalendarDays />الدروس <b>{sheikh.lessons.length}</b></span>
              <span><Users />المفتوحة <b>{sheikh.lessons.filter((l) => l.type === "public").length}</b></span>
              <span><BookOpen />الخاصة <b>{sheikh.lessons.filter((l) => l.type === "private").length}</b></span>
            </div>
            <Link className="text-link" viewTransition={!reduced} to={`/sheikhs/${sheikh.id}`}>
              عرض سيرة الشيخ <ArrowLeft />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
