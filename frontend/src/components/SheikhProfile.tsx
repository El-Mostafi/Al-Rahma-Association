import useReducedMotion from "../hooks/useReducedMotion";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Facebook, Youtube } from "lucide-react";
import { SHEIKHS_DATA } from "../data/sheikhs";
import { galleryPhotos } from "../data/gallery";
import InstituteTour from "./InstituteTour";

function SheikhProfile() {
  const reduced = useReducedMotion();
  const teacher = SHEIKHS_DATA[0];
  const reading = galleryPhotos[1];
  const stage = useRef<HTMLDivElement>(null);

  // Measure untransformed boxes only when layout changes. CSS interpolates between
  // the print on the wall and the same photograph in the biography during scroll.
  useLayoutEffect(() => {
    const frame = stage.current;
    if (!frame || reduced) return;
    const wall = frame.querySelector<HTMLElement>(".tour-wall");
    const print = frame.querySelector<HTMLElement>(".tour-print-reading");
    const pair = frame.querySelector<HTMLElement>(".profile-photos");
    const photo = frame.querySelector<HTMLElement>(".profile-reading");
    if (!wall || !print || !pair || !photo) return;

    const measure = () => {
      if (!photo.offsetWidth) return;
      const x = wall.offsetLeft + print.offsetLeft - pair.offsetLeft - photo.offsetLeft - photo.offsetWidth / 2;
      const y = wall.offsetTop + print.offsetTop - pair.offsetTop - photo.offsetTop - photo.offsetHeight / 2;
      photo.style.setProperty("--start-x", x + "px");
      photo.style.setProperty("--start-y", y + "px");
      photo.style.setProperty("--start-scale", String(print.offsetWidth / photo.offsetWidth));
    };

    const observer = new ResizeObserver(measure);
    [wall, print, pair, photo, frame].forEach((element) => observer.observe(element));
    measure();
    return () => observer.disconnect();
  }, [reduced]);
  return (
    <section className="home-profile" id="tour" aria-labelledby="tour-title">
      <div className="tour-stage" ref={stage}>
        <InstituteTour />
        <div
          className="profile-frame"
          role="region"
          aria-labelledby="supervisor"
          onFocusCapture={(event) => {
            // Keyboard navigation can reach the biography before the camera does.
            const actions = event.target.closest(".profile-actions");
            if (actions && event.target.matches(":focus-visible") && getComputedStyle(actions).opacity !== "1") {
              event.currentTarget.closest("#tour")?.scrollIntoView({ block: "end", behavior: "instant" });
            }
          }}
        >
          <div className="site-width profile-inner">
            <div className="profile-intro">
              <p className="section-label">{teacher.title}</p>
              <h2 id="supervisor">الشيخ {teacher.name}</h2>
              <p>{teacher.bio}</p>
              <div className="profile-actions">
                <Link viewTransition={!reduced} to={`/sheikhs/${teacher.id}`}>
                  سيرة الشيخ <ArrowLeft />
                </Link>
                <Link to="/sheikhs">جميع المشايخ</Link>
                {teacher.socialMedia?.facebook && (
                  <a href={teacher.socialMedia.facebook} aria-label="صفحة الشيخ على فيسبوك">
                    <Facebook />
                  </a>
                )}
                {teacher.socialMedia?.youtube && (
                  <a href={teacher.socialMedia.youtube} aria-label="قناة الشيخ على يوتيوب">
                    <Youtube />
                  </a>
                )}
              </div>
            </div>
            <div className="profile-photos">
              <div className="profile-reading">
                <img src={reading.thumbnail} alt={reading.alt} loading="lazy" />
              </div>
              {teacher.image && (
                <img
                  src={teacher.image}
                  alt={`الشيخ ${teacher.name}`}
                  loading="lazy"
                  className="profile-portrait"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SheikhProfile;
