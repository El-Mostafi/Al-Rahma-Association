import goldQuran from "../images/covers/quran-gold.webp";
import blueQuran from "../images/covers/quran-blue.webp";
import books from "../images/covers/bookshelves.webp";
import reading from "../images/gallery/reading.webp";
import { WEEK_DAYS } from "../constants";
import { SHEIKHS_DATA } from "./sheikhs";

export const activeLessons = SHEIKHS_DATA.flatMap((teacher) =>
  teacher.lessons
    .filter((lesson) => lesson.active)
    .map((lesson) => ({ ...lesson, teacher })),
);

export const publicLessons = activeLessons.filter(
  (lesson) => lesson.type === "public",
);

const weekdayFormat = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  timeZone: "Africa/Casablanca",
});
const weekdayKeys = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function getMeknesWeekday() {
  return WEEK_DAYS[weekdayKeys.indexOf(weekdayFormat.format(new Date()))];
}

export function scheduleDayId(day: string) {
  return "weekday-" + WEEK_DAYS.indexOf(day);
}

export function getLessonImage(subject: string) {
  if (/القرآن|تفسير|التجويد/.test(subject)) return blueQuran;
  if (/البخاري|الأحكام/.test(subject)) return goldQuran;
  if (/ألفية|الفقه|موطأ|مدارج/.test(subject)) return books;
  return reading;
}
