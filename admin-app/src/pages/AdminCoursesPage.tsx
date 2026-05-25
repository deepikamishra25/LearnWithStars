import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '@learnwithstars/shared-ui';
import type { Course } from '../data/mockData';
import { useAdminStore } from '../store/adminStore';
import { CourseModal } from '../components/CourseModal';

export const AdminCoursesPage: React.FC = () => {
  const { courses, teachers, deleteCourse } = useAdminStore();
  const [modalCourse, setModalCourse] = useState<Course | undefined | null>(null);

  const teacherName = (id: string) =>
    teachers.find((t) => t.id === id)?.name ?? 'Unknown';

  const handleDelete = (course: Course) => {
    if (window.confirm(`Delete "${course.title}"? This removes all lessons.`)) {
      deleteCourse(course.id);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Courses"
        action={
          <button
            type="button"
            onClick={() => setModalCourse(undefined)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF4B91] text-white font-semibold text-sm"
          >
            <Plus className="w-4 h-4" /> Add Course
          </button>
        }
      />

      <div className="bg-[#181930] border border-zinc-800/60 rounded-2xl overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-[#A0A4C0] bg-[#12132A]">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Level</th>
              <th className="p-4">Teacher</th>
              <th className="p-4">Enrolled</th>
              <th className="p-4 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="border-t border-zinc-800/40">
                <td className="p-4 text-white font-medium">{course.title}</td>
                <td className="p-4">{course.category}</td>
                <td className="p-4">{course.level}</td>
                <td className="p-4">{teacherName(course.teacherId)}</td>
                <td className="p-4">{course.enrolledCount}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setModalCourse(course)}
                      className="p-2 rounded-lg hover:bg-[#1E2040] text-[#4B8BF5]"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(course)}
                      className="p-2 rounded-lg hover:bg-[#1E2040] text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalCourse !== null && (
        <CourseModal
          course={modalCourse}
          onClose={() => setModalCourse(null)}
        />
      )}
    </div>
  );
};
