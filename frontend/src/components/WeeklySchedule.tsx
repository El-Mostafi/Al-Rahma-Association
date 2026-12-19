import { ArrowLeft } from "lucide-react";
import { SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import CardCarousel from "./CardCarousel";
import LessonCard from "./LessonCard";
import { publicLessons } from "../data/schedule";

function WeeklySchedule() {
  return (
    <section className="home-lessons" aria-labelledby="weekly-lessons">
      <div className="site-width">
        <div className="section-heading">
          <div>
            <p className="section-label">مجالس مفتوحة للجميع</p>
            <h2 id="weekly-lessons">جدول الدروس الأسبوعي</h2>
          </div>
          <Link to="/schedule">الجدول الكامل <ArrowLeft /></Link>
        </div>

        <CardCarousel delay={5500}>
          {publicLessons.map((lesson) => (
            <SwiperSlide key={lesson.id}>
              <LessonCard lesson={lesson} teacher={lesson.teacher} view="home" />
            </SwiperSlide>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}

export default WeeklySchedule;
