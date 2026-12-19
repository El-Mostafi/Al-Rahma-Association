import { useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import usePhotoSwipe from "../hooks/usePhotoSwipe";

interface PhotoViewerProps {
  photos: { original: string; caption: string; alt: string }[];
  initialIndex: number;
  onDismiss: () => void;
}

export default function PhotoViewer({ photos, initialIndex, onDismiss }: PhotoViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = photos[index];

  useLayoutEffect(() => {
    const viewer = dialog.current;
    if (!viewer) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    viewer.showModal();
    return () => {
      viewer.close();
      document.body.style.overflow = previous;
    };
  }, []);

  function step(offset: number) {
    setIndex((i) => (i + offset + photos.length) % photos.length);
  }

  const swipe = usePhotoSwipe(step);
  return (
    <dialog
      ref={dialog}
      className="photo-dialog"
      aria-label="عارض صور المعهد"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? 1 : -1);
        }
      }}
    >
      <div className="photo-viewer">
        <button type="button" className="viewer-close" aria-label="إغلاق الصورة" onClick={onDismiss}>
          <X size={22} />
        </button>
        <img key={current.original} src={current.original} alt={current.alt} draggable={false} {...swipe} />
        <div className="viewer-bar">
          <button type="button" aria-label="الصورة السابقة" onClick={() => step(-1)}>
            <ChevronRight />
          </button>
          <div aria-live="polite" aria-atomic="true">
            {current.caption}
            <small dir="ltr">
              {(index + 1).toLocaleString("ar")} / {photos.length.toLocaleString("ar")}
            </small>
          </div>
          <button type="button" aria-label="الصورة التالية" onClick={() => step(1)}>
            <ChevronLeft />
          </button>
        </div>
      </div>
    </dialog>
  );
}
