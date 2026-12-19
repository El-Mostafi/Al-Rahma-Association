import { ArrowLeft, Clock, MapPin, User } from "lucide-react";
import useReducedMotion from "../hooks/useReducedMotion";
import { Link, useViewTransitionState } from "react-router-dom";
import type { NewsItem } from "../data/news";

export default function StoryCard({ item, detailed = false }: { item: NewsItem; detailed?: boolean }) {
  const Heading = detailed ? "h2" : "h3";
  const to = `/news/${item.id}`;
  const moving = useViewTransitionState(to);
  const reduced = useReducedMotion();
  return (
    <Link className="home-story" to={to} viewTransition={!reduced} aria-label={item.title}>
      <div className="story-image" style={{ viewTransitionName: moving ? "article-photo" : undefined }}>
        <img src={item.image} alt={item.imageAlt} loading="lazy" />
      </div>
      <div className="story-meta">
        <span>{item.category}</span>
        {item.date}
      </div>
      <Heading>{item.title}</Heading>
      <p>{item.description}</p>
      {detailed && (
        <div className="article-meta">
          <span><User />{item.author}</span>
          {item.location && <span><MapPin />{item.location}</span>}
          <span><Clock />وقت القراءة: {item.readTime}</span>
        </div>
      )}
      <span className="story-more">
        {detailed ? "اقرأ التفاصيل" : "اقرأ المزيد"} <ArrowLeft size={19} />
      </span>
    </Link>
  );
}
