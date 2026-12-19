import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  intro?: string;
  label?: ReactNode;
  photo?: { src: string; alt: string; position?: string };
  framed?: boolean;
  children?: ReactNode;
}

export default function PageBanner({
  title, intro, label, photo, framed, children,
}: PageBannerProps) {
  return (
    <div className={`page-banner ${framed ? "framed-banner" : ""} ${photo ? "" : "centered-banner"}`}>
      <div className="site-width banner-inner">
        <div className="banner-copy">
          {label && <div className="section-label">{label}</div>}
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
          {children}
        </div>
        {photo && (
          <div className="banner-photo">
            <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
          </div>
        )}
      </div>
    </div>
  );
}

export function MissingPage({ title, intro, to, back, code }: {
  title: string;
  intro?: string;
  to: string;
  back: string;
  code?: string;
}) {
  return (
    <div className="missing-page">
      <PageBanner title={code ?? title}>
        {code && <h2>{title}</h2>}
        {intro && <p>{intro}</p>}
        <Link className="page-button gold-button" to={to}>
          <ArrowRight size={20} />{back}
        </Link>
      </PageBanner>
    </div>
  );
}
