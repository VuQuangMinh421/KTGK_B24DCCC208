import { useEffect, useState } from "react";
import { fakeCourses } from "./sampleData";
import { getCourses, saveCourses } from "./storage";

export default function useCourses() {

  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    const stored = getCourses();

    if (!stored.length) {
      saveCourses(fakeCourses);
      setCourses(fakeCourses);
    } else {
      setCourses(stored);
    }
  }, []);

  const update = (data: any[]) => {
    setCourses(data);
    saveCourses(data);
  };

  const add = (c: any) => update([...courses, c]);

  const edit = (c: any) =>
    update(courses.map(x => x.id === c.id ? c : x));

  const remove = (id: string) =>
    update(courses.filter(x => x.id !== id));

  return { courses, add, edit, remove };
}