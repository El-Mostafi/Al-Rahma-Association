import { useState } from "react";
import { Expand } from "lucide-react";
import { SwiperSlide } from "swiper/react";
import CardCarousel from "./CardCarousel";
import PhotoViewer from "./PhotoViewer";
import { galleryPhotos } from "../data/gallery";

export default function PhotoGallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" aria-labelledby="album-title">
      <div className="text-center mb-6">
        <span className="section-label justify-center">معرض الصور</span>
        <h2 className="page-heading" id="album-title">جولة في رحاب المعهد</h2>
      </div>
      <CardCarousel gallery delay={6500} className="gallery-swiper-desktop">
        {galleryPhotos.map((photo, index) => (
          <SwiperSlide
            key={photo.thumbnail}
            className="!w-full md:!w-[600px] md:max-w-[75%]"
          >
            <button
              type="button"
              className="group relative w-full overflow-hidden rounded-xl focus-visible:outline-offset-[-4px]"
              aria-label={`تكبير الصورة: ${photo.caption}`}
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true });
                setSelected(index);
              }}
            >
              <img
                src={photo.thumbnail}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-72 md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: photo.position }}
              />
              <span className="absolute bottom-0 inset-x-0 p-6 pt-16 bg-gradient-to-t from-[#092f2b] to-transparent text-white flex items-center justify-between font-bold">
                {photo.caption}
                <Expand size={20} aria-hidden="true" />
              </span>
            </button>
          </SwiperSlide>
        ))}
      </CardCarousel>

      {selected !== null && (
        <PhotoViewer photos={galleryPhotos} initialIndex={selected} onDismiss={() => setSelected(null)} />
      )}
    </section>
  );
}
