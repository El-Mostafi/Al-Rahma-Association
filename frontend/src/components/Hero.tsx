import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, BookOpen, CalendarDays, ChevronLeft, ChevronRight, Expand, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_NAME } from "../constants";
import { galleryPhotos } from "../data/gallery";
import { SHEIKHS_DATA } from "../data/sheikhs";
import { Binding, BookSilhouette, FrontCover } from "./BookBinding";
import usePhotoSwipe from "../hooks/usePhotoSwipe";
import useReducedMotion from "../hooks/useReducedMotion";
import portrait from "../images/chaikh_wide_image.jpg";
import portraitPreview from "../images/covers/portrait-wide.webp";
import LessonSpotlight from "./LessonSpotlight";
import PhotoViewer from "./PhotoViewer";

const teacherName = `الشيخ ${SHEIKHS_DATA[0].name}`;
const photos = [
  {
    original: portrait,
    thumbnail: portraitPreview,
    alt: teacherName,
    caption: teacherName,
    position: "50% 20%",
  },
  { ...galleryPhotos[1], position: "50% 52%" },
  galleryPhotos[2],
  galleryPhotos[0],
];

function Hero() {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [viewing, setViewing] = useState(false);
  const [opening, setOpening] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) setOpening(false);
  }, [reducedMotion]);

  // The progress ring is the slideshow clock. Suspend it with the photograph.
  useEffect(() => {
    if (!stage.current) return;
    let visible = true;
    const onVisibility = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onVisibility();
    });
    observer.observe(stage.current);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  function choose(index: number) {
    setPaused(true);
    setSelected((index + photos.length) % photos.length);
  }

  const swipe = usePhotoSwipe((direction) => choose(selected + direction));
  return (
    <section className="home-hero" aria-labelledby="institute-title">
      <div
        className="hero-stage"
        ref={stage}
        data-playing={!paused && inView && !viewing && !reducedMotion && !opening}
      >
        <BookSilhouette />
        <div className={`folio${opening && !reducedMotion ? " is-opening" : ""}`}
          onFocusCapture={(event) => {
            if (event.target.matches(":focus-visible")) setOpening(false);
          }}
          onAnimationEnd={(event) => {
            if (event.animationName === "set-book") setOpening(false);
          }}>
          <div className="hero-inner">
            <div className="photo-leaf">
              <Binding />
              <div className="photo-surface">
                <div className="hero-scenes" {...swipe}>
                  {photos.map((photo, i) => (
                    <img
                      key={photo.thumbnail}
                      className={i === selected ? "is-selected" : ""}
                      src={photo.thumbnail}
                      alt={photo.alt}
                      aria-hidden={i !== selected}
                      style={{ objectPosition: photo.position }}
                      draggable={false}
                      decoding="async"
                      // React 18 forwards the native lowercase attribute.
                      {...{ fetchpriority: i === 0 ? "high" : "low" }}
                    />
                  ))}
                </div>
                <div className="scene-controls" role="group" aria-label="صور المعهد">
                  <button
                    className="scene-expand"
                    type="button"
                    aria-label={`تكبير الصورة: ${photos[selected].caption}`}
                    aria-haspopup="dialog"
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) setPaused(true);
                    }}
                    onClick={(event) => {
                      event.currentTarget.focus({ preventScroll: true });
                      setViewing(true);
                    }}
                  >
                    <Expand size={18} aria-hidden="true" />
                    <span key={selected}>{photos[selected].caption}</span>
                  </button>
                  <button type="button" className="leaf-step" aria-label="الصورة السابقة" onClick={() => choose(selected - 1)}>
                    <ChevronRight size={23} />
                  </button>
                  <div
                    className="scene-picker"
                    onKeyDown={(event) => {
                      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                      event.preventDefault();
                      const buttons = [...event.currentTarget.querySelectorAll("button")];
                      const i = buttons.indexOf(event.target as HTMLButtonElement);
                      const next = (i + (event.key === "ArrowLeft" ? 1 : -1) + photos.length) % photos.length;
                      buttons[next].focus();
                      choose(next);
                    }}
                  >
                    {photos.map((photo, i) => (
                      <button
                        type="button"
                        key={photo.original}
                        aria-label={`عرض صورة ${photo.alt}`}
                        aria-pressed={selected === i}
                        onFocus={() => setPaused(true)}
                        onClick={() => choose(i)}
                      >
                        <img src={photo.thumbnail} alt="" style={{ objectPosition: photo.position }} />
                      </button>
                    ))}
                  </div>
                  <button type="button" className="leaf-step" aria-label="الصورة التالية" onClick={() => choose(selected + 1)}>
                    <ChevronLeft size={23} />
                  </button>
                  {!reducedMotion && (
                    <button
                      type="button"
                      className="scene-play"
                      aria-label={paused ? "تشغيل عرض الصور" : "إيقاف عرض الصور مؤقتًا"}
                      onClick={() => setPaused(!paused)}
                    >
                      <svg viewBox="0 0 44 44" fill="none" className="scene-progress" aria-hidden="true">
                        <circle cx="22" cy="22" r="20" />
                        <circle key={selected} cx="22" cy="22" r="20" pathLength="1"
                          onAnimationEnd={() => setSelected((i) => (i + 1) % photos.length)} />
                      </svg>
                      {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
                    </button>
                  )}
                </div>
              </div>
            </div>
            <div className="title-leaf">
              <Binding />
              <div className="title-surface">
                <div className="hero-copy">
                  <h1 id="institute-title">{SITE_NAME}</h1>
                  <p className="hero-motto">منارة علم وتربية</p>
                  <p className="hero-intro">
                    نسعى لنشر العلم الشرعي الأصيل والتربية الإيمانية الصحيحة
                    من خلال دروس القرآن والحديث والفقه بمكناس.
                  </p>
                  <div className="hero-actions">
                    <Link to="/about">
                      تعرّف على المعهد <ArrowLeft />
                    </Link>
                    <Link to="/schedule">
                      <CalendarDays /> جدول الدروس
                    </Link>
                  </div>
                </div>

                <a href="#tour" className="tour-link">
                  <ArrowDown size={19} aria-hidden="true" /> جولة مصوّرة
                </a>
              </div>
              {!reducedMotion && (
                <button type="button" className="silk-marker" title="إعادة فتح الكتاب"
                  aria-label="إعادة فتح الكتاب" onClick={() => setOpening(true)}>
                  <BookOpen size={20} aria-hidden="true" />
                </button>
              )}
              {opening && <FrontCover />}
            </div>
            {opening && <FrontCover />}
          </div>
        </div>
      </div>
      {viewing && (
        <PhotoViewer photos={photos} initialIndex={selected} onDismiss={() => setViewing(false)} />
      )}
      <LessonSpotlight />
    </section>
  );
}

export default Hero;
