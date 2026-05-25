import type { AI_Teacher, LessonCelebrityMedia } from '../data/mockData';

export function getLessonVideoUrl(
  lessonId: string,
  celebrityId: string,
  media: LessonCelebrityMedia[],
  fallbackUrl: string
): string {
  const match = media.find(
    (m) => m.lessonId === lessonId && m.celebrityId === celebrityId
  );
  return match?.videoUrl ?? fallbackUrl;
}

export function resolveActiveCelebrityId(
  activeCelebrityId: string | null,
  defaultCelebrityId: string | undefined,
  celebrities: AI_Teacher[]
): string {
  if (activeCelebrityId && celebrities.some((c) => c.id === activeCelebrityId)) {
    return activeCelebrityId;
  }
  if (defaultCelebrityId && celebrities.some((c) => c.id === defaultCelebrityId)) {
    return defaultCelebrityId;
  }
  return celebrities[0]?.id ?? '';
}

export function getCelebrityById(
  celebrities: AI_Teacher[],
  celebrityId: string
): AI_Teacher | undefined {
  return celebrities.find((c) => c.id === celebrityId);
}
