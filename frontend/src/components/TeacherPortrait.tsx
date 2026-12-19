import { useViewTransitionState } from "react-router-dom";
import type { Sheikh } from "../types";

export default function TeacherPortrait({ teacher }: { teacher: Sheikh }) {
  const moving = useViewTransitionState(`/sheikhs/${teacher.id}`);
  const style = moving ? { viewTransitionName: "teacher-photo" } : undefined;
  return teacher.image ? (
    <img style={style} src={teacher.image} alt={teacher.name} className="teacher-photo" />
  ) : (
    <span style={style} className="teacher-monogram" aria-hidden="true">{teacher.name[0]}</span>
  );
}
