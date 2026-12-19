import { Facebook, Youtube, GraduationCap, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { NAV_LINKS, SITE_NAME } from "../constants";
import { useLayoutEffect, useRef, useState } from "react";
import { SHEIKHS_DATA } from "../data/sheikhs";

function Header() {
  const channels = SHEIKHS_DATA[0].socialMedia;
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  function underline(link?: HTMLElement | null) {
    const menu = nav.current;
    if (!menu) return;
    const target = link ?? menu.querySelector<HTMLElement>("a[aria-current]");
    menu.style.setProperty("--line-x", (target?.offsetLeft ?? 0) + "px");
    menu.style.setProperty("--line-width", (target?.offsetWidth ?? 0) + "px");
  }

  useLayoutEffect(() => {
    if (!nav.current) return;
    const observer = new ResizeObserver(() => underline());
    observer.observe(nav.current);
    nav.current.querySelectorAll("a").forEach((link) => observer.observe(link));
    underline();
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute bg-white p-3">
        الانتقال إلى المحتوى
      </a>
      <div className="site-width header-row">
        <Link to="/" onClick={() => setOpen(false)} className="brand">
          <img src="/institute-book.svg" alt="" width="56" height="49" />
          <div>
            <p>{SITE_NAME}</p>
            <span>للقرآن الكريم والعلوم الشرعية</span>
          </div>
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="nav-toggle"
          ref={toggle}
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          ref={nav}
          id="mobile-nav"
          aria-label="التنقل الرئيسي"
          className={open ? "site-nav is-open" : "site-nav"}
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              onMouseEnter={(event) => underline(event.currentTarget)}
              onMouseLeave={() => underline()}
              onFocus={(event) => underline(event.currentTarget)}
              onBlur={() => underline()}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="header-social">
            <a href={channels?.facebook} aria-label="فيسبوك"><Facebook size={20} /></a>
            <a href={channels?.youtube} aria-label="يوتيوب"><Youtube size={22} /></a>
          </div>
        </nav>

        <Link to="/enrollment" className="enroll-link" onClick={() => setOpen(false)}>
          <GraduationCap size={21} />
          التسجيل
        </Link>
      </div>
    </header>
  );
}

export default Header;
