import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '@learnwithstars/shared-ui';
import type { AI_Teacher } from '../data/mockData';
import { useAdminStore } from '../store/adminStore';
import { CelebrityModal } from '../components/CelebrityModal';
import { InstructorAvatar } from '../components/InstructorAvatar';

export const AdminCelebritiesPage: React.FC = () => {
  const { teachers, courses, deleteTeacher } = useAdminStore();
  const [modalTeacher, setModalTeacher] = useState<AI_Teacher | undefined | null>(
    null
  );

  const handleDelete = (teacher: AI_Teacher) => {
    const linked = courses.filter((c) => c.teacherId === teacher.id).length;
    const msg =
      linked > 0
        ? `"${teacher.name}" has ${linked} course(s). Delete teacher and linked courses?`
        : `Delete "${teacher.name}"?`;
    if (window.confirm(msg)) {
      deleteTeacher(teacher.id);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Celebrities"
        action={
          <button
            type="button"
            onClick={() => setModalTeacher(undefined)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF7A00] text-white font-semibold text-sm"
          >
            <Plus className="w-4 h-4" /> Add Celebrity
          </button>
        }
      />

      <div className="bg-[#181930] border border-zinc-800/60 rounded-2xl overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-[#A0A4C0] bg-[#12132A]">
            <tr>
              <th className="p-4">Avatar</th>
              <th className="p-4">Name</th>
              <th className="p-4">Role</th>
              <th className="p-4">Rating</th>
              <th className="p-4 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id} className="border-t border-zinc-800/40">
                <td className="p-4">
                  <InstructorAvatar
                    icon={teacher.professionIcon ?? 'code'}
                    accentColor={teacher.accentColor}
                    size="sm"
                  />
                </td>
                <td className="p-4 text-white font-medium">{teacher.name}</td>
                <td className="p-4 max-w-xs truncate">{teacher.role}</td>
                <td className="p-4">{teacher.rating.toFixed(2)}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setModalTeacher(teacher)}
                      className="p-2 rounded-lg hover:bg-[#1E2040] text-[#4B8BF5]"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(teacher)}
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

      {modalTeacher !== null && (
        <CelebrityModal
          teacher={modalTeacher}
          onClose={() => setModalTeacher(null)}
        />
      )}
    </div>
  );
};
