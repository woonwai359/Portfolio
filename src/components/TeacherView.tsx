"use client";

import { useState } from "react";
import { useStudentStore } from "../store/studentStore";

export default function TeacherView() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const { students } = useStudentStore();

  const selectedStudent = students.find((s) => s.id === selectedId);

  const studentPhoto = selectedStudent?.studentPhotoUrl;
  const studentWorks = selectedStudent?.studentWorksUrls ?? [];

  return (
    <div className="p-6 bg-pink-50 rounded-2xl shadow-lg border-2 border-pink-200">
      <h2 className="text-2xl font-bold mb-4 text-pink-600 text-center">Teacher View </h2>

      {/* รายชื่อนักเรียน */}
      <ul className="space-y-2">
        {students.map((student) => (
          <li
            key={student.id}
            className="p-3 border-2 border-pink-200 rounded-xl cursor-pointer hover:bg-pink-100 flex items-center gap-4"
            onClick={() => setSelectedId(student.id)}
          >
            <span className="text-pink-700 font-medium">
              {student.firstName} {student.lastName} | GPA: {student.gpa}
            </span>
          </li>
        ))}
      </ul>

      {/* รายละเอียดนักเรียนที่เลือก */}
      {selectedStudent && (
        <div className="mt-6 p-4 border-2 border-pink-200 rounded-2xl bg-pink-50">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-pink-700">
              <p><strong>ชื่อ:</strong> {selectedStudent.firstName} {selectedStudent.lastName}</p>
              <p><strong>โรงเรียน:</strong> {selectedStudent.school}</p>
              <p><strong>GPA:</strong> {selectedStudent.gpa}</p>
              <p><strong>สาขา:</strong> {selectedStudent.major}</p>
              <p><strong>มหาวิทยาลัย:</strong> {selectedStudent.university}</p>
            </div>
          </div>

          {/* รูปหน้า */}
          {studentPhoto && (
            <img
              src={studentPhoto}
              alt="รูปนักเรียน"
              className="w-32 h-32 rounded-full object-cover border-2 border-pink-300 mb-4 cursor-pointer"
              onClick={() => setLightboxUrl(studentPhoto)}
            />
          )}

          {/* ผลงาน */}
          {studentWorks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {studentWorks.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt={`ผลงาน ${idx + 1}`}
                  className="w-full h-auto rounded-lg border-2 border-pink-200 cursor-pointer"
                  onClick={() => setLightboxUrl(url)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Lightbox */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 cursor-pointer"
          onClick={() => setLightboxUrl(null)}
        >
          <img src={lightboxUrl} alt="ขยาย" className="max-w-full max-h-full rounded-lg shadow-lg" />
        </div>
      )}
    </div>
  );
}
