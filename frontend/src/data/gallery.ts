import group from "../images/gallery/group.webp";
import reading from "../images/gallery/reading.webp";
import libraryMeeting from "../images/gallery/library-meeting.webp";
import tribute from "../images/gallery/tribute.webp";
import presentation from "../images/gallery/presentation.webp";
import trophy from "../images/gallery/trophy.webp";
import groupFull from "../images/associationImage1.jpg";
import readingFull from "../images/associationImage6.jpg";
import libraryFull from "../images/associationImage4.jpg";
import tributeFull from "../images/associationImage8.jpg";
import presentationFull from "../images/associationImage2.jpg";
import trophyFull from "../images/associationImage7.jpg";

export const galleryPhotos = [
  {
    thumbnail: group,
    original: groupFull,
    caption: "لقاء جماعي",
    alt: "مجموعة من المشاركين يصطفّون لصورة تذكارية",
    position: "50% 47%",
  },
  {
    thumbnail: reading,
    original: readingFull,
    caption: "مجلس قراءة",
    alt: "قراءة من كتاب مفتوح وتدوين ملاحظات في المجلس",
    position: "50% 62%",
  },
  {
    thumbnail: libraryMeeting,
    original: libraryFull,
    caption: "جلسة في المكتبة",
    alt: "حديث بين اثنين من الحضور أمام رفوف الكتب",
    position: "50% 33%",
  },
  {
    thumbnail: tribute,
    original: tributeFull,
    caption: "من لحظات التكريم",
    alt: "مشاركان يعرضان شهادة مؤطّرة",
    position: "50% 41%",
  },
  {
    thumbnail: presentation,
    original: presentationFull,
    caption: "هدية تذكارية",
    alt: "أحد الفتيان يتسلّم هدية في حضور المشاركين",
    position: "50% 44%",
  },
  {
    thumbnail: trophy,
    original: trophyFull,
    caption: "تسليم تذكار",
    alt: "مشاركان يحملان درعًا تذكاريًا",
    position: "50% 40%",
  },
];
