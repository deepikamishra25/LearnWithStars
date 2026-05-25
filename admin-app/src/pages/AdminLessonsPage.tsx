import { useState } from 'react';
import { ChevronDown, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '@learnwithstars/shared-ui';
import type { Lesson } from '../data/mockData';
import { useAdminStore } from '../store/adminStore';
import { LessonModal } from '../components/LessonModal';

export const AdminLessonsPage: React.FC = () => {
  const { courses, addLesson, updateLesson, deleteLesson } = useAdminStore();
  const [selectedCourseId, setSelectedCourseId] = useState(
    courses[0]?.id ?? ''
  );
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
    {}
  );
  const [modal, setModal] = useState<{
    sectionTitle: string;
    lesson?: Lesson;
  } | null>(null);

  const course = courses.find((c) => c.id === selectedCourseId);

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Lessons" />

      <div>
        <label className="block text-sm text-[#A0A4C0] mb-2">Select course</label>
        <select
          value={selectedCourseId}
          onChange={(e) => setSelectedCourseId(e.target.value)}
          className="w-full max-w-md px-4 py-3 rounded-xl bg-[#181930] border border-zinc-700 text-white"
        >
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      {course ? (
        <div className="space-y-3">
          {course.syllabus.map((section) => {
            const open = expandedSections[section.title] ?? true;
            return (
              <div
                key={section.title}
                className="bg-[#181930] border border-zinc-800/60 rounded-2xl overflow-hidden"
              >
                <div className="w-full flex items-center justify-between p-4 hover:bg-[#1E2040]">
                  <button
                    type="button"
                    onClick={() => toggleSection(section.title)}
                    className="flex-1 flex items-center gap-2 text-left font-semibold text-white"
                  >
                    {open ? (
                      <ChevronDown className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                    {section.title}
                    <span className="text-xs text-[#A0A4C0] font-normal">
                      ({section.lessons.length} lessons)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModal({ sectionTitle: section.title })}
                    className="flex items-center gap-1 text-xs text-[#00E5A3] px-3 py-1.5 rounded-lg bg-[#00E5A3]/10 shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Add Lesson
                  </button>
                </div>
                {open && (
                  <ul className="border-t border-zinc-800/40">
                    {section.lessons.map((lesson) => (
                      <li
                        key={lesson.id}
                        className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/30 last:border-0"
                      >
                        <div>
                          <p className="text-white text-sm font-medium">
                            {lesson.title}
                          </p>
                          <p className="text-xs text-[#A0A4C0]">
                            {lesson.duration} · {lesson.quiz?.length ?? 0} quiz Qs
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setModal({
                                sectionTitle: section.title,
                                lesson,
                              })
                            }
                            className="p-2 rounded-lg hover:bg-[#1E2040] text-[#4B8BF5]"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (
                                window.confirm(`Delete lesson "${lesson.title}"?`)
                              ) {
                                deleteLesson(course.id, lesson.id);
                              }
                            }}
                            className="p-2 rounded-lg hover:bg-[#1E2040] text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-[#A0A4C0]">No courses available.</p>
      )}

      {modal && course && (
        <LessonModal
          sectionTitle={modal.sectionTitle}
          lesson={modal.lesson}
          onClose={() => setModal(null)}
          onSave={(data) => {
            if (modal.lesson) {
              updateLesson(course.id, modal.lesson.id, data);
            } else {
              addLesson(course.id, modal.sectionTitle, data);
            }
          }}
        />
      )}
    </div>
  );
};
