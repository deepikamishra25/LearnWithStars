import { useEffect, useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import type { Lesson, QuizQuestion } from '../data/mockData';

interface LessonModalProps {
  sectionTitle: string;
  lesson?: Lesson;
  onClose: () => void;
  onSave: (lesson: Omit<Lesson, 'id'>) => void;
}

const emptyQuestion = (): QuizQuestion => ({
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
});

export const LessonModal: React.FC<LessonModalProps> = ({
  sectionTitle,
  lesson,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('30m');
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState(
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  );
  const [resourcesText, setResourcesText] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([
    emptyQuestion(),
    emptyQuestion(),
  ]);

  useEffect(() => {
    if (lesson) {
      setTitle(lesson.title);
      setDuration(lesson.duration);
      setDescription(lesson.description);
      setVideoUrl(lesson.videoUrl);
      setResourcesText(lesson.resources.join(', '));
      setQuestions(lesson.quiz ?? [emptyQuestion(), emptyQuestion()]);
    }
  }, [lesson]);

  const valid =
    title.trim() &&
    duration.trim() &&
    description.trim() &&
    videoUrl.trim() &&
    questions.length >= 2 &&
    questions.every(
      (q) =>
        q.question.trim() &&
        q.options.every((o) => o.trim()) &&
        q.correctAnswer >= 0 &&
        q.correctAnswer <= 3
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    onSave({
      title: title.trim(),
      duration: duration.trim(),
      description: description.trim(),
      videoUrl: videoUrl.trim(),
      resources: resourcesText
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean),
      quiz: questions.map((q) => ({
        question: q.question.trim(),
        options: q.options.map((o) => o.trim()) as [
          string,
          string,
          string,
          string,
        ],
        correctAnswer: q.correctAnswer,
      })),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-[#181930] border border-zinc-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <h2 className="text-lg font-semibold text-white">
            {lesson ? 'Edit Lesson' : 'Add Lesson'} — {sectionTitle}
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
          <input
            placeholder="Duration *"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <textarea
            placeholder="Description *"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <input
            placeholder="Video URL *"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
          <input
            placeholder="Resources (comma-separated)"
            value={resourcesText}
            onChange={(e) => setResourcesText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />

          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Quiz questions</h3>
              <button
                type="button"
                onClick={() => setQuestions([...questions, emptyQuestion()])}
                className="flex items-center gap-1 text-xs text-[#00E5A3]"
              >
                <Plus className="w-4 h-4" /> Add question
              </button>
            </div>
            {questions.map((q, qi) => (
              <div
                key={qi}
                className="p-3 rounded-xl bg-[#0D0E1A] border border-zinc-800 space-y-2"
              >
                <div className="flex justify-between">
                  <span className="text-xs text-[#A0A4C0]">Question {qi + 1}</span>
                  {questions.length > 2 && (
                    <button
                      type="button"
                      onClick={() =>
                        setQuestions(questions.filter((_, i) => i !== qi))
                      }
                      className="text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <input
                  value={q.question}
                  onChange={(e) => {
                    const next = [...questions];
                    next[qi] = { ...q, question: e.target.value };
                    setQuestions(next);
                  }}
                  placeholder="Question text"
                  className="w-full px-2 py-1.5 rounded bg-[#181930] border border-zinc-700 text-white text-sm"
                />
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`correct-${qi}`}
                      checked={q.correctAnswer === oi}
                      onChange={() => {
                        const next = [...questions];
                        next[qi] = { ...q, correctAnswer: oi };
                        setQuestions(next);
                      }}
                    />
                    <input
                      value={opt}
                      onChange={(e) => {
                        const next = [...questions];
                        const opts = [...q.options] as string[];
                        opts[oi] = e.target.value;
                        next[qi] = {
                          ...q,
                          options: opts as [string, string, string, string],
                        };
                        setQuestions(next);
                      }}
                      placeholder={`Option ${oi + 1}`}
                      className="flex-1 px-2 py-1.5 rounded bg-[#181930] border border-zinc-700 text-white text-sm"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={!valid}
            className="w-full py-2.5 rounded-xl font-semibold text-white bg-[#00E5A3] text-zinc-950 disabled:opacity-40"
          >
            Save lesson
          </button>
        </form>
      </div>
    </div>
  );
};
