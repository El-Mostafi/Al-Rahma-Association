import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { WEEK_DAYS } from "../constants";
import { getLessonImage, publicLessons, scheduleDayId } from "../data/schedule";
import useMeknesWeekday from "../hooks/useMeknesWeekday";

const lessons = WEEK_DAYS.flatMap((day) =>
  publicLessons
    .filter((lesson) => lesson.day === day)
    .sort((a, b) => Number(a.time.includes("المغرب")) - Number(b.time.includes("المغرب"))),
);

function LessonStrip({ today }: { today: string }) {
  const [direction, setDirection] = useState<"next" | "previous">();
  const [index, setIndex] = useState(() => {
    const first = lessons.findIndex(
      (lesson) => WEEK_DAYS.indexOf(lesson.day) >= WEEK_DAYS.indexOf(today),
    );
    return first < 0 ? 0 : first;
  });
  const lesson = lessons[index];
  if (!lesson) return null;
  const tomorrow = WEEK_DAYS[(WEEK_DAYS.indexOf(today) + 1) % WEEK_DAYS.length];
  const label = lesson.day === today ? "درس اليوم" : lesson.day === tomorrow ? "درس الغد" : "درس مفتوح";

  function step(offset: number) {
    setDirection(offset > 0 ? "next" : "previous");
    setIndex((i) => (i + offset + lessons.length) % lessons.length);
  }

  return (
    <aside className="site-width lesson-spotlight" aria-label="الدروس المفتوحة">
      <Link
        to={`/schedule#${scheduleDayId(lesson.day)}`}
        className="spotlight-link"
        data-direction={direction}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="spotlight-day" key={lesson.day}>
          <CalendarDays size={28} />
          <span><strong>{label}</strong>{lesson.day}</span>
        </span>
        <span className="spotlight-subject" key={lesson.id}>
          <img src={getLessonImage(lesson.subject)} alt="" width="74" height="66" />
          <span>
            <strong>{lesson.subject}</strong>
            الشيخ {lesson.teacher.name}
          </span>
        </span>
        <span className="spotlight-detail" key={lesson.time}><Clock />{lesson.time}</span>
        <span className="spotlight-detail" key={lesson.location}><MapPin />{lesson.location}</span>
      </Link>
      {lessons.length > 1 && (
        <div className="lesson-controls">
          <button onClick={() => step(-1)} aria-label="الدرس السابق"><ChevronRight /></button>
          <button onClick={() => step(1)} aria-label="الدرس التالي"><ChevronLeft /></button>
        </div>
      )}
    </aside>
  );
}

export default function LessonSpotlight() {
  const today = useMeknesWeekday();
  return <LessonStrip key={today} today={today} />;
}
