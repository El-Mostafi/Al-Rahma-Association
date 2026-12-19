import { MissingPage } from "../components/PageBanner";

export default function NotFoundPage() {
  return (
    <MissingPage
      code="404"
      title="الصفحة غير موجودة"
      intro="عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها"
      to="/"
      back="العودة للرئيسية"
    />
  );
}
