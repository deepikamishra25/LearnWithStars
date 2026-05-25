import { useAdminStore } from '../store/adminStore';

export const AdminDashboardPage: React.FC = () => {
  const { courses, learners } = useAdminStore();

  const totalEnrollments = learners.reduce(
    (sum, l) => sum + l.enrolledCourses.length,
    0
  );
  const totalCompletedLessons = learners.reduce(
    (sum, l) => sum + l.completedLessons.length,
    0
  );
  const totalBadges = learners.reduce((sum, l) => sum + l.badges.length, 0);

  const courseStats = courses.map((course) => {
    const enrolled = learners.filter((l) =>
      l.enrolledCourses.includes(course.id)
    ).length;
    const lessonIds = course.syllabus.flatMap((s) => s.lessons.map((l) => l.id));
    const completions = learners.reduce(
      (sum, l) =>
        sum + l.completedLessons.filter((id) => lessonIds.includes(id)).length,
      0
    );
    const avgCompletion =
      enrolled > 0 && lessonIds.length > 0
        ? Math.round((completions / (enrolled * lessonIds.length)) * 100)
        : 0;
    return { course, enrolled, avgCompletion };
  });

  const topCourses = [...courseStats]
    .sort((a, b) => b.enrolled - a.enrolled)
    .slice(0, 5);

  const lessonCompletionMap = new Map<string, number>();
  for (const course of courses) {
    for (const section of course.syllabus) {
      for (const lesson of section.lessons) {
        const count = learners.filter((l) =>
          l.completedLessons.includes(lesson.id)
        ).length;
        lessonCompletionMap.set(
          `${course.title} — ${lesson.title}`,
          count
        );
      }
    }
  }
  const topLessons = [...lessonCompletionMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const statCards = [
    { label: 'Total Learners', value: learners.length },
    { label: 'Total Enrollments', value: totalEnrollments },
    { label: 'Completed Lessons', value: totalCompletedLessons },
    { label: 'Badges Awarded', value: totalBadges },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-3xl font-bold text-white">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-[#181930] border border-zinc-800/60 rounded-2xl p-6"
          >
            <p className="text-sm text-[#A0A4C0]">{card.label}</p>
            <p className="text-3xl font-bold text-white mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[#181930] border border-zinc-800/60 rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold text-white mb-4">Course enrollments</h2>
          <table className="w-full text-sm text-left">
            <thead className="text-[#A0A4C0]">
              <tr>
                <th className="pb-2">Course</th>
                <th className="pb-2">Enrolled</th>
                <th className="pb-2">Avg %</th>
              </tr>
            </thead>
            <tbody>
              {courseStats.map(({ course, enrolled, avgCompletion }) => (
                <tr key={course.id} className="border-t border-zinc-800/40">
                  <td className="py-2 text-white">{course.title}</td>
                  <td className="py-2">{enrolled}</td>
                  <td className="py-2">{avgCompletion}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="bg-[#181930] border border-zinc-800/60 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Top enrolled courses</h2>
            <ul className="space-y-2 text-sm">
              {topCourses.map(({ course, enrolled }) => (
                <li key={course.id} className="flex justify-between text-[#A0A4C0]">
                  <span className="text-white truncate pr-4">{course.title}</span>
                  <span>{enrolled}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#181930] border border-zinc-800/60 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Top completed lessons</h2>
            <ul className="space-y-2 text-sm">
              {topLessons.map(([title, count]) => (
                <li key={title} className="flex justify-between text-[#A0A4C0]">
                  <span className="text-white truncate pr-4">{title}</span>
                  <span>{count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
