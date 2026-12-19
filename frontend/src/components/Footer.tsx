import { Facebook, Youtube, MapPin, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { NAV_LINKS, SITE_NAME } from "../constants";
import { SHEIKHS_DATA } from "../data/sheikhs";

function Footer() {
  const teacher = SHEIKHS_DATA[0];
  return (
    <footer className="bg-[#092F2B] text-white relative overflow-hidden">
      <div className="site-width py-12 md:py-16 relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/institute-book.svg" className="w-12" alt="" />
              <div>
                <h3 className="text-xl font-bold">{SITE_NAME}</h3>
                <p className="text-xs text-gray-300">
                  للقرآن الكريم والعلوم الشرعية
                </p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              منارة علم وتربية، نسعى لنشر العلم الشرعي الأصيل والتربية الإيمانية
              الصحيحة.
            </p>
            <div className="flex gap-3">
              <a
                href={teacher.socialMedia?.facebook}
                aria-label="صفحة الشيخ على فيسبوك"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#edc372] hover:text-[#092F2B] flex items-center justify-center transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href={teacher.socialMedia?.youtube}
                aria-label="قناة الشيخ على يوتيوب"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#edc372] hover:text-[#092F2B] flex items-center justify-center transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#edc372]">
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#edc372] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#edc372]">
              معلومات الاتصال
            </h3>
            <p className="flex gap-3 items-center text-gray-300 mb-4">
              <MapPin size={20} className="text-[#edc372]" /> مكناس، المغرب
            </p>
            <Link
              to="/about#gallery"
              className="text-gray-300 hover:text-[#edc372]"
            >
              معرض الصور
            </Link>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#edc372]">
              التسجيل في المعهد
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              اطّلع على شروط الالتحاق والوثائق المطلوبة للتسجيل في المعهد.
            </p>
            <Link
              to="/enrollment"
              className="bg-[#edc372] hover:bg-[#f5d18c] text-[#092F2B] py-3 rounded-full font-semibold flex items-center justify-center gap-2"
            >
              <GraduationCap size={18} /> دليل التسجيل
            </Link>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-gray-300 text-sm text-center">
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()} {SITE_NAME} بمكناس
          </p>
          <p>تحت إشراف فضيلة الشيخ {teacher.name}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
