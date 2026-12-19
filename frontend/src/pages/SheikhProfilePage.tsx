import { useParams } from "react-router-dom";
import { Facebook, Twitter, Youtube, Globe, CalendarDays, BookOpen, Files } from "lucide-react";
import { SwiperSlide } from "swiper/react";
import CardCarousel from "../components/CardCarousel";
import LessonCard from "../components/LessonCard";
import TeacherPortrait from "../components/TeacherPortrait";
import { MissingPage } from "../components/PageBanner";
import { SHEIKHS_DATA } from "../data/sheikhs";
import shelves from "../images/covers/bookshelves.webp";

const lessonGroups = [
  { type: "public", title: "الدروس المفتوحة", description: "دروس مفتوحة للجميع، يمكن لأي شخص حضورها" },
  { type: "private", title: "الدروس الخاصة", description: "دروس خاصة لطلبة العلم المتقدمين" },
];

export default function SheikhProfilePage() {
  const { id } = useParams();
  const sheikh = SHEIKHS_DATA.find((s) => String(s.id) === id);
  if (!sheikh) {
    return <MissingPage title="الشيخ غير موجود" to="/sheikhs" back="العودة لقائمة المشايخ" />;
  }

  const channels = [
    { url: sheikh.socialMedia?.facebook, name: "فيسبوك", icon: Facebook },
    { url: sheikh.socialMedia?.twitter, name: "تويتر", icon: Twitter },
    { url: sheikh.socialMedia?.youtube, name: "يوتيوب", icon: Youtube },
    { url: sheikh.socialMedia?.website, name: "الموقع الإلكتروني", icon: Globe },
  ].filter(({ url }) => url);

  return (
    <div className="inner-page">
      <div className="bio-hero">
        <div className="site-width bio-inner">
          <div>
            <div className="section-label">{sheikh.title}</div>
            <h1>الشيخ {sheikh.name}</h1>
            <p>{sheikh.bio}</p>
            {sheikh.specializations && <p className="subjects">{sheikh.specializations.join(" · ")}</p>}
            {channels.length > 0 && (
              <div className="social-row">
                {channels.map(({ url, icon: Icon, name }) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                    <Icon />
                  </a>
                ))}
              </div>
            )}
          </div>
          <TeacherPortrait teacher={sheikh} />
        </div>
      </div>
      <div className="site-width page-content">
        <section className="bio-overview">
          {sheikh.fullBio && (
            <div>
              <h2 className="page-heading">نبذة عن الشيخ</h2>
              <p>{sheikh.fullBio}</p>
            </div>
          )}
          {!!sheikh.achievements?.length && (
            <div className="surface">
              <h2>المسيرة العلمية</h2>
              <ul className="point-list">
                {sheikh.achievements.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}
        </section>

        {lessonGroups.map((group) => {
          const lessons = sheikh.lessons.filter((lesson) => lesson.type === group.type);
          if (!lessons.length) return null;
          return (
            <section key={group.type}>
              <h2 className="page-heading">{group.title}</h2>
              <p className="section-intro">{group.description}</p>
              <CardCarousel className={`${group.type}-lessons-swiper`} wide>
                {lessons.map((lesson) => (
                  <SwiperSlide key={lesson.id}>
                    <LessonCard lesson={lesson} view="profile" />
                  </SwiperSlide>
                ))}
              </CardCarousel>
            </section>
          );
        })}

        {!!sheikh.books?.length && (
          <section id="books">
            <h2 className="page-heading">الكتب والمؤلفات</h2>
            <p className="section-intro">مؤلفات وكتب الشيخ في العلوم الشرعية</p>
            <CardCarousel className="books-swiper">
              {sheikh.books.map((book) => (
                <SwiperSlide key={book.title}>
                  <article className="lesson-card">
                    <div className="lesson-cover">
                      <img src={shelves} alt="" loading="lazy" />
                      <span><BookOpen />{book.category}</span>
                      <h3>{book.title}</h3>
                    </div>
                    <div className="lesson-body">
                      <p>{book.description}</p>
                      <div className="lesson-details">
                        <span><Files />عدد الصفحات {book.pages}</span>
                        <span><CalendarDays />سنة النشر {book.year}</span>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </CardCarousel>
          </section>
        )}
      </div>
    </div>
  );
}
