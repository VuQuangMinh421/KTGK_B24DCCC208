
import { load, save } from "./storage";
import { fakeCourses } from "@pages/sampleData";

export const CourseService = {
  getAll() {
    const data = load();
    if (!data.length) {
      save(fakeCourses);
      return fakeCourses;
    }
    return data;
  },

  saveAll(courses: any[]) {
    save(courses);
  },
};