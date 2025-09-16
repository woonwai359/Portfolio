import { create } from "zustand";

export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  school?: string;
  gpa?: number;
  major?: string;
  university?: string;
  studentPhotoUrl?: string;    // รูปหน้า
  studentWorksUrls?: string[]; // ผลงานหลายไฟล์
};

type StudentStore = {
  students: Student[];
  addStudent: (student: Student) => void;
};

export const useStudentStore = create<StudentStore>((set) => ({
  students: [],
  addStudent: (student) => set((state) => ({
    students: [...state.students, student],
  })),
}));
