import { Link } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { SwiperSlide } from "swiper/react";
import CardCarousel from "../components/CardCarousel";
import LessonCard from "../components/LessonCard";
import PageBanner from "../components/PageBanner";
import { WEEK_DAYS } from "../constants";
import { galleryPhotos } from "../data/gallery";
import { activeLessons, scheduleDayId } from "../data/schedule";
import useMeknesWeekday from "../hooks/useMeknesWeekday";

const lessonsByDay = WEEK_DAYS.map((day) => ({
  day,
  lessons: activeLessons.filter((lesson) => lesson.day === day),
}));

export default function SchedulePage() {
  const today = useMeknesWeekday();
  const reading = galleryPhotos[1];

  return (
    <div className="inner-page">
      <PageBanner
        label="برنامجنا الأسبوعي"
        title="جدول الدروس الأسبوعي"
        intro="دروس ومحاضرات مشايخ معهد الرحمة بمكناس"
        photo={{ src: reading.original, alt: reading.alt, position: "50% 41%" }}
      />
      <div className="site-width">
        <nav aria-label="أيام الأسبوع" className="surface weekday-nav">
          {WEEK_DAYS.map((day) => (
            <Link key={day} to={`#${scheduleDayId(day)}`} aria-current={day === today ? "date" : undefined}>
              {day}{day === today && " (اليوم)"}
            </Link>
          ))}
        </nav>
        <div className="schedule-days">
          {lessonsByDay.map(({ day, lessons }) => (
            <section key={day} id={scheduleDayId(day)}>
              <h2 className="page-heading"><CalendarDays /> {day}</h2>
              {lessons.length === 0 ? (
                <p>لا توجد دروس مدرجة لهذا اليوم.</p>
              ) : (
                <CardCarousel>
                  {lessons.map((lesson) => (
                    <SwiperSlide key={lesson.id}>
                      <LessonCard lesson={lesson} teacher={lesson.teacher} view="schedule" />
                    </SwiperSlide>
                  ))}
                </CardCarousel>
              )}
            </section>
          ))}
          <div className="text-center">
            <Link className="page-button" to="/sheikhs">عرض جميع المشايخ <ArrowLeft size={20} /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
