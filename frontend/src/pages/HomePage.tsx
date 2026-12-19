import Hero from "../components/Hero";
import SheikhProfile from "../components/SheikhProfile";
import WeeklySchedule from "../components/WeeklySchedule";
import News from "../components/News";

/**
 * صفحة الرئيسية - تعرض جميع أقسام الصفحة الرئيسية
 */
function HomePage() {
  return (
    <>
      <Hero />
      <SheikhProfile />
      <WeeklySchedule />
      <News />
    </>
  );
}

export default HomePage;
