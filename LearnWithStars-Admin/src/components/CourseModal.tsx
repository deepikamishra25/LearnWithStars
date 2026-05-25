import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Course, CourseCategory } from '../data/mockData';
import { useAdminStore } from '../store/adminStore';

const CATEGORIES: CourseCategory[] = [
  'Python',
  'CSS',
  'JavaScript',
  'React',
  'Node.js',
  'MERN',
  'SQL',
  'TypeScript',
];

const LEVELS: Course['level'][] = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];

interface CourseModalProps {
  course?: Course;
  onClose: () => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose }) => {
  const { teachers, addCourse, updateCourse } = useAdminStore();
  const isEdit = Boolean(course);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [category, setCategory] = useState<CourseCategory>('Python');
  const [level, setLevel] = useState<Course['level']>('Beginner');
  const [coverImage, setCoverImage] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [duration, setDuration] = useState('4h • 4 Lessons');

  useEffect(() => {
    if (course) {
      setTitle(course.title);
      setDescription(course.description);
      setLongDescription(course.longDescription);
      setCategory(course.category);
      setLevel(course.level);
      setCoverImage(course.coverImage);
      setTeacherId(course.teacherId);
      setDuration(course.duration);
    } else if (teachers[0]) {
      setTeacherId(teachers[0].id);
    }
  }, [course, teachers]);

  const valid =
    title.trim() &&
    description.trim() &&
    longDescription.trim() &&
    coverImage.trim() &&
    teacherId;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;

    const payload = {
      title: title.trim(),
      description: description.trim(),
      longDescription: longDescription.trim(),
      teacherId,
      duration,
      category,
      level,
      coverImage: coverImage.trim(),
      syllabus: course?.syllabus ?? [],
    };

    if (isEdit && course) {
      updateCourse(course.id, payload);
    } else {
      addCourse(payload);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-[#181930] border border-zinc-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <h2 className="text-lg font-semibold text-white">
            {isEdit ? 'Edit Course' : 'Add Course'}
          </h2>
          <button type="button" onClick={onClose} className="text-[#A0A4C0] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          <input
            placeholder="Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <textarea
            placeholder="Short description *"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <textarea
            placeholder="Long description *"
            value={longDescription}
            onChange={(e) => setLongDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CourseCategory)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as Course['level'])}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <input
            placeholder="Cover image URL *"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <input
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <select
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          >
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={!valid}
            className="w-full py-2.5 rounded-xl font-semibold text-white bg-[#FF7A00] disabled:opacity-40"
          >
            {isEdit ? 'Save' : 'Create'}
          </button>
        </form>
      </div>
    </div>
  );
};
