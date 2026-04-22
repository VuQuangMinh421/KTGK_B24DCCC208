export enum CourseStatus {
  OPEN = "Đang mở",
  PAUSED = "Tạm dừng",
  CLOSED = "Đã kết thúc",
}

export interface Course {
  id: string;
  name: string;
  teacherId: string;
  students: number;
  description: string;
  status: CourseStatus;
}