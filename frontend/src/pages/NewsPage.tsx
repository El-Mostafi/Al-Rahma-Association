import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import PageBanner from "../components/PageBanner";
import StoryCard from "../components/StoryCard";
import { NEWS_DATA } from "../data/news";
import { galleryPhotos } from "../data/gallery";

const pageSize = 6;

export default function NewsPage() {
  const [current, setCurrent] = useState(1);
  const total = Math.ceil(NEWS_DATA.length / pageSize);
  const stories = NEWS_DATA.slice((current - 1) * pageSize, current * pageSize);
  const tribute = galleryPhotos[3];

  function showPage(page: number) {
    setCurrent(page);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="inner-page">
      <PageBanner
        title="الأخبار والفعاليات"
        intro="تابع آخر أخبار وفعاليات معهد الرحمة"
        photo={{ src: tribute.original, alt: tribute.alt, position: "50% 30%" }}
      />
      <div className="site-width page-content">
        <div className="story-grid">
          {stories.map((item) => <StoryCard key={item.id} item={item} detailed />)}
        </div>
        {total > 1 && (
          <nav className="story-pages" aria-label="صفحات الأخبار">
            <button onClick={() => showPage(current - 1)} disabled={current === 1} aria-label="الصفحة السابقة">
              <ChevronRight />
            </button>
            {Array.from({ length: total }, (_, i) => i + 1).map((page) => (
              <button key={page} onClick={() => showPage(page)} aria-current={page === current ? "page" : undefined}>
                {page}
              </button>
            ))}
            <button onClick={() => showPage(current + 1)} disabled={current === total} aria-label="الصفحة التالية">
              <ChevronLeft />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
