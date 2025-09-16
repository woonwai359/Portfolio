"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useStudentStore } from "../store/studentStore";

type FormData = {
  firstName: string;
  lastName: string;
  school?: string;
  gpa?: number;
  major?: string;
  university?: string;
  photo?: FileList;
  works?: FileList;
};

const PortfolioForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FormData>();
  const addStudent = useStudentStore((state) => state.addStudent);

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const onSubmit = (data: FormData) => {
    const studentPhotoUrl = data.photo?.[0] ? URL.createObjectURL(data.photo[0]) : undefined;
    const studentWorksUrls = data.works ? Array.from(data.works).map(f => URL.createObjectURL(f)) : [];

    addStudent({
      ...data,
      id: Date.now().toString(),
      studentPhotoUrl,
      studentWorksUrls,
    });

    setPhotoPreview(null);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto p-6 bg-pink-50 rounded-2xl border-2 border-pink-200 space-y-4 shadow-lg">
      <h2 className="text-2xl font-bold text-pink-600 text-center">Portfolio</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input {...register("firstName")} placeholder="ชื่อ" className="w-full border rounded-md p-2" />
        <input {...register("lastName")} placeholder="นามสกุล" className="w-full border rounded-md p-2" />
      </div>

      <input {...register("school")} placeholder="โรงเรียน" className="w-full border rounded-md p-2" />
      <input {...register("gpa")} type="number" step="0.01" placeholder="GPA" className="w-full border rounded-md p-2" />
      <input {...register("major")} placeholder="สาขาที่สนใจ" className="w-full border rounded-md p-2" />
      <input {...register("university")} placeholder="มหาวิทยาลัย" className="w-full border rounded-md p-2" />

      <div>
        <label className="text-pink-700 font-medium">รูปนักเรียน:</label>
        <input {...register("photo")} type="file" accept="image/*" onChange={handlePhotoChange} className="w-full border rounded-md p-2" />
        {photoPreview && <img src={photoPreview} alt="preview" className="mt-2 w-32 h-32 rounded-full object-cover border-2 border-pink-300" />}
      </div>

      <div>
        <label className="text-pink-700 font-medium">ไฟล์ผลงาน (หลายไฟล์):</label>
        <input {...register("works")} type="file" accept="image/*" multiple className="w-full border rounded-md p-2" />
      </div>

      <button type="submit" className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition">
        บันทึกข้อมูล
      </button>
    </form>
  );
};

export default PortfolioForm;
