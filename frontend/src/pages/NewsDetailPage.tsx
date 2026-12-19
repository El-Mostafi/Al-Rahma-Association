import { useParams, Link } from "react-router-dom";
import { CalendarDays, User, MapPin, Clock, ArrowRight, ChevronLeft } from "lucide-react";
import PageBanner, { MissingPage } from "../components/PageBanner";
import StoryCard from "../components/StoryCard";
import { NEWS_DATA } from "../data/news";

export default function NewsDetailPage() {
  const { id } = useParams();
  const news = NEWS_DATA.find((item) => String(item.id) === id);
  if (!news) {
    return <MissingPage title="الخبر غير موجود" to="/news" back="العودة إلى الأخبار" />;
  }

  const related = NEWS_DATA.filter(
    (item) => item.category === news.category && item.id !== news.id,
  ).slice(0, 3);

  return (
    <div className="inner-page">
      <article>
        <PageBanner
          framed
          label={news.category}
          title={news.title}
          photo={{ src: news.image, alt: news.imageAlt }}
        >
          <div className="article-meta">
            <span><CalendarDays />{news.date}</span>
            <span><User />{news.author}</span>
            <span><Clock />{news.readTime}</span>
            {news.location && <span><MapPin />{news.location}</span>}
          </div>
        </PageBanner>
        <div className="site-width article-body">
          <nav className="crumbs" aria-label="مسار التصفح">
            <Link to="/">الرئيسية</Link><ChevronLeft />
            <Link to="/news">الأخبار</Link><ChevronLeft />
            <span aria-current="page">{news.title}</span>
          </nav>
          <p className="article-lead">{news.description}</p>
          {news.fullContent.split(/\n+/).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <Link to="/news" className="text-link"><ArrowRight />العودة إلى جميع الأخبار</Link>
        </div>
      </article>
      {related.length > 0 && (
        <section className="site-width page-content">
          <h2 className="page-heading mb-6">أخبار ذات صلة</h2>
          <div className="story-grid">
            {related.map((item) => <StoryCard key={item.id} item={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}
