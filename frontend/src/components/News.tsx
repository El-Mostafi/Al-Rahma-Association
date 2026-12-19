import { ArrowLeft } from "lucide-react";
import { SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import CardCarousel from "./CardCarousel";
import StoryCard from "./StoryCard";
import { NEWS_DATA } from "../data/news";

function News() {
  return (
    <section className="home-news" aria-labelledby="latest-news">
      <div className="site-width">
        <div className="section-heading">
          <div>
            <p className="section-label">أخبار المعهد</p>
            <h2 id="latest-news">آخر الأخبار والفعاليات</h2>
          </div>
          <Link to="/news">جميع الأخبار <ArrowLeft /></Link>
        </div>

        <CardCarousel>
          {NEWS_DATA.map((item) => (
            <SwiperSlide key={item.id}>
              <StoryCard item={item} />
            </SwiperSlide>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}

export default News;
