const KEY = "COURSES";

export const getCourses = () =>
    JSON.parse(localStorage.getItem(KEY) || "[]");

export const saveCourses = (data: any) =>
    localStorage.setItem(KEY, JSON.stringify(data));