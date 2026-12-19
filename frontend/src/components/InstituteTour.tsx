import { useState } from "react";
import { ArrowLeft, Expand } from "lucide-react";
import { galleryPhotos } from "../data/gallery";
import PhotoViewer from "./PhotoViewer";

export default function InstituteTour() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      <div className="tour-album">
        <div className="tour-wall">
          {galleryPhotos.map((photo, index) => (
            <button
              key={photo.thumbnail}
              type="button"
              className={index === 1 ? "tour-print tour-print-reading" : "tour-print"}
              tabIndex={-1}
              aria-haspopup="dialog"
              aria-label={`تكبير الصورة: ${photo.caption}`}
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true });
                setSelected(index);
              }}
            >
              <img src={photo.thumbnail} alt={photo.alt} loading="lazy"
                style={{ objectPosition: index === 1 ? undefined : photo.position }} />
              <Expand size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="tour-center">
          <h2 id="tour-title">في رحاب المعهد</h2>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              setSelected(0);
            }}
          >
            تصفّح الصور <ArrowLeft size={21} aria-hidden="true" />
          </button>
        </div>
      </div>
      {selected !== null && (
        <PhotoViewer photos={galleryPhotos} initialIndex={selected} onDismiss={() => setSelected(null)} />
      )}
    </>
  );
}
