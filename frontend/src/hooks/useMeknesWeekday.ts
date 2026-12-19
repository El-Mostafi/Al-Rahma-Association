import { useEffect, useState } from "react";
import { getMeknesWeekday } from "../data/schedule";

export default function useMeknesWeekday() {
  const [today, setToday] = useState(getMeknesWeekday);
  useEffect(() => {
    const update = () => setToday(getMeknesWeekday());
    const interval = window.setInterval(update, 60_000);
    window.addEventListener("focus", update);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, []);
  return today;
}
