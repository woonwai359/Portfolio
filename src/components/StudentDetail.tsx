import { create } from "zustand";

export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  address?: string;
  phone?: string;
  school?: string;
  gpa: number;
  skills?: string;
  reason?: string;
  major?: string;
  university?: string;
  photoUrl?: string;
  worksUrls: string[]; // <<< ต้องมี type array
};

type StudentStore = {
  students: Student[];
  addStudent: (student: Student) => void;
};

export const useStudentStore = create<StudentStore>((set) => ({
  students: [],
  addStudent: (student) => set((state) => ({ students: [...state.students, student] })),
}));
