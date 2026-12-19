import { ArrowLeft, CalendarDays, Clock, LockKeyhole, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { getLessonImage, scheduleDayId } from "../data/schedule";
import reading from "../images/gallery/reading.webp";
import type { Lesson, Sheikh } from "../types";
import TeacherPortrait from "./TeacherPortrait";

interface LessonCardProps {
  lesson: Lesson;
  teacher?: Sheikh;
  view: "home" | "schedule" | "profile";
}

export default function LessonCard({ lesson, teacher, view }: LessonCardProps) {
  const onSchedule = view === "schedule";
  const isPublic = lesson.type === "public";
  const image = getLessonImage(lesson.subject);
  const cover = (
    <>
      <img loading="lazy" src={image} alt="" className={image === reading ? "reading-photo" : undefined} />
      {onSchedule ? (
        <span className={isPublic ? "" : "restricted"}>
          {isPublic ? <Users /> : <LockKeyhole />}
          {isPublic ? "مفتوح للجميع" : "خاص"}
        </span>
      ) : (
        <span><CalendarDays />{lesson.day}</span>
      )}
      <h3>{lesson.subject}</h3>
    </>
  );

  return (
    <article className="lesson-card">
      {onSchedule ? (
        <div className="lesson-cover">{cover}</div>
      ) : (
        <Link to={`/schedule#${scheduleDayId(lesson.day)}`} className="lesson-cover">
          {cover}
        </Link>
      )}
      <div className="lesson-body">
        {teacher && (
          <Link to={`/sheikhs/${teacher.id}`}>
            {onSchedule ? (
              <>
                <TeacherPortrait teacher={teacher} />
                <span>الشيخ {teacher.name}<small>{teacher.title}</small></span>
              </>
            ) : (
              <>
                {teacher.image && <img src={teacher.image} loading="lazy" alt="" />}
                الشيخ {teacher.name}
              </>
            )}
          </Link>
        )}
        {view !== "home" && lesson.description && <p>{lesson.description}</p>}
        <div className="lesson-details">
          <span><Clock /><span className="sr-only">الوقت</span>{lesson.time}</span>
          <span><MapPin /><span className="sr-only">المكان</span>{lesson.location}</span>
        </div>
        {onSchedule && teacher && (
          <Link className="text-link" to={`/sheikhs/${teacher.id}`}>
            المزيد عن الشيخ <ArrowLeft />
          </Link>
        )}
      </div>
    </article>
  );
}
