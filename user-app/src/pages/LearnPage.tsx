import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { lessonCelebrityMedia, useStore } from '../store/useStore';
import {
  getCelebrityById,
  getLessonVideoUrl,
  resolveActiveCelebrityId,
} from '../utils/lessonMedia';
import { Play, Pause, Volume2, FileText, CheckCircle2, ArrowLeft, RefreshCw, Info, Users } from 'lucide-react';
import { SwitchInstructorModal } from '../components/SwitchInstructorModal';
import { InstructorToast } from '../components/InstructorToast';
import { AiDisclaimer } from '../components/AiDisclaimer';
import { InstructorAvatar } from '../components/InstructorAvatar';
import { formatTime } from '../utils/calculations';
import { calculateQuizScore } from '../utils/calculations';

export const LearnPage: React.FC = () => {
  const { id: courseId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    courses,
    teachers,
    user,
    completeLesson,
    submitQuizScore,
    activeLessonId,
    setActiveLesson,
    activeCelebrityId,
    setActiveCelebrity,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'resources' | 'notes' | 'quiz'>('overview');
  const [showSwitchModal, setShowSwitchModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Custom video player states
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  // Quiz states
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Notes state
  const [notesText, setNotesText] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLInputElement>(null);

  const course = courses.find((c) => c.id === courseId);
  const resolvedCelebrityId = resolveActiveCelebrityId(
    activeCelebrityId,
    course?.teacherId,
    teachers
  );
  const celebrity = getCelebrityById(teachers, resolvedCelebrityId);

  useEffect(() => {
    if (!course) {
      navigate('/courses');
      return;
    }

    const allLessonIds = course.syllabus.flatMap((s) => s.lessons.map((l) => l.id));
    if (!activeLessonId || !allLessonIds.includes(activeLessonId)) {
      if (course.syllabus[0]?.lessons[0]) {
        setActiveLesson(course.syllabus[0].lessons[0].id);
      }
    }
  }, [course, activeLessonId, navigate, setActiveLesson]);

  // Load custom notes for this lesson
  useEffect(() => {
    if (activeLessonId) {
      const savedNotes = localStorage.getItem(`stars-note-${activeLessonId}`);
      setNotesText(savedNotes || '');
      
      // Reset quiz state when switching lessons
      setSelectedAnswers({});
      setQuizSubmitted(false);
      setQuizScore(null);
      setIsPlaying(false);
    }
  }, [activeLessonId]);

  const activeLesson = course?.syllabus
    .flatMap((s) => s.lessons)
    .find((l) => l.id === activeLessonId);

  const lessonVideoUrl =
    activeLesson && celebrity
      ? getLessonVideoUrl(
          activeLesson.id,
          celebrity.id,
          lessonCelebrityMedia,
          activeLesson.videoUrl
        )
      : '';

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !lessonVideoUrl) return;
    video.src = lessonVideoUrl;
    video.load();
    setIsPlaying(false);
    setCurrentTime(0);
  }, [lessonVideoUrl, activeLessonId]);

  // Handle Video Events
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
    };

    const handleDurationChange = () => {
      setDuration(video.duration);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('durationchange', handleDurationChange);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('durationchange', handleDurationChange);
    };
  }, [activeLessonId]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  if (!course || !user || !activeLesson || !celebrity) {
    return null;
  }

  const isCompleted = user.completedLessons.includes(activeLesson.id);

  // Video Controls
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleSpeedChange = (speed: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = speed;
    setPlaybackSpeed(speed);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const v = parseFloat(e.target.value);
    video.volume = v;
    setVolume(v);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const time = (parseFloat(e.target.value) / 100) * duration;
    video.currentTime = time;
    setCurrentTime(time);
  };

  const handleSwitchCelebrity = (celebrityId: string) => {
    if (celebrityId === activeCelebrityId) {
      setShowSwitchModal(false);
      return;
    }
    setActiveCelebrity(celebrityId);
    setShowSwitchModal(false);
    const next = getCelebrityById(teachers, celebrityId);
    if (next) {
      setToastMessage(`Now learning with ${next.name}`);
    }
  };

  // Mark lesson as complete
  const handleMarkComplete = () => {
    completeLesson(activeLesson.id, course.id);
  };

  // Notes Saving
  const handleSaveNotes = (text: string) => {
    setNotesText(text);
    localStorage.setItem(`stars-note-${activeLesson.id}`, text);
  };

  // Quiz Handling
  const handleQuizAnswer = (qIdx: number, oIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers({ ...selectedAnswers, [qIdx]: oIdx });
  };

  const handleSubmitQuiz = () => {
    if (!activeLesson.quiz) return;
    
    // Check if all questions are answered
    if (Object.keys(selectedAnswers).length < activeLesson.quiz.length) {
      alert('Please answer all questions before submitting.');
      return;
    }

    let correctCount = 0;
    activeLesson.quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const score = calculateQuizScore(correctCount, activeLesson.quiz.length);
    setQuizScore(score);
    setQuizSubmitted(true);
    submitQuizScore(activeLesson.id, score);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizScore(null);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 space-y-6 animate-fade-in">
      {showSwitchModal && (
        <SwitchInstructorModal
          celebrities={teachers}
          activeCelebrityId={resolvedCelebrityId}
          onSelect={handleSwitchCelebrity}
          onClose={() => setShowSwitchModal(false)}
        />
      )}

      {toastMessage && (
        <InstructorToast
          message={toastMessage}
          onDismiss={() => setToastMessage(null)}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <Link
            to="/"
            className="p-2 rounded-xl bg-[#181930] border border-zinc-800/40 text-[#A0A4C0] hover:text-white transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs text-[#FF7A00] font-bold uppercase tracking-widest">
              {course.title}
            </span>
            <h1 className="text-lg sm:text-xl font-bold text-white leading-tight">
              {activeLesson.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-11 sm:pl-0">
          <InstructorAvatar
            icon={celebrity.professionIcon}
            accentColor={celebrity.accentColor}
            size="sm"
          />
          <div className="min-w-0">
            <p className="text-[10px] text-[#A0A4C0] uppercase font-bold tracking-wider">
              Your instructor
            </p>
            <p className="text-sm font-bold text-white truncate">{celebrity.name}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowSwitchModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF4B91] text-white text-xs font-bold hover:opacity-90 transition-opacity shrink-0"
          >
            <Users className="w-4 h-4" />
            Switch
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Player and Tabs */}
        <div className={`${isCinemaMode ? 'lg:col-span-12' : 'lg:col-span-8'} space-y-6`}>
          {/* Custom Video Player Container */}
          <div className={`relative rounded-3xl overflow-hidden bg-black border ${isCinemaMode ? 'border-[#4B8BF5]/35 shadow-card-glow' : 'border-zinc-800/50'} group transition-all duration-300`}>
            <div className="video-container bg-black">
              <video
                ref={videoRef}
                src={lessonVideoUrl}
                className="w-full h-full object-contain"
                onClick={togglePlay}
              />

              <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FF7A00]/90 text-white border border-[#FF7A00]">
                  AI Voice
                </span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-black/60 text-[#A0A4C0] border border-zinc-700/80 max-w-[140px] truncate">
                  {lessonCelebrityMedia.find(
                    (m) =>
                      m.lessonId === activeLesson.id &&
                      m.celebrityId === celebrity.id
                  )?.voiceLabel ?? celebrity.name}
                </span>
              </div>
              
              {/* Giant Play Overlay */}
              {!isPlaying && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#4B8BF5] hover:bg-[#4B8BF5]/90 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 scale-100 hover:scale-105 transition-all duration-300 z-20"
                >
                  <Play className="w-6 h-6 fill-current translate-x-0.5" />
                </button>
              )}

              {/* Bottom Custom Controls Overlays */}
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/85 to-transparent flex flex-col space-y-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 z-20">
                {/* Timeline slider */}
                <div className="flex items-center space-x-3 w-full">
                  <span className="text-xs text-zinc-400 font-semibold">{formatTime(currentTime)}</span>
                  <input
                    type="range"
                    ref={progressRef}
                    min="0"
                    max="100"
                    value={duration > 0 ? (currentTime / duration) * 100 : 0}
                    onChange={handleProgressChange}
                    className="flex-grow h-1.5 rounded-full bg-zinc-800 accent-[#4B8BF5] hover:accent-[#4B8BF5]/90 cursor-pointer transition-colors"
                  />
                  <span className="text-xs text-zinc-400 font-semibold">{formatTime(duration)}</span>
                </div>

                {/* Primary controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {/* Play/Pause */}
                    <button onClick={togglePlay} className="text-zinc-300 hover:text-white transition-colors">
                      {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                    </button>

                    {/* Volume */}
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-4 h-4 text-zinc-400" />
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="w-16 h-1 rounded-full bg-zinc-800 accent-zinc-350 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    {/* Speed Selector */}
                    <div className="flex items-center bg-[#12132A] border border-zinc-800/40 rounded-lg px-2 py-1 text-xs font-semibold">
                      <span className="text-zinc-500 mr-2">SPEED</span>
                      <select
                        value={playbackSpeed}
                        onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
                        className="bg-transparent text-zinc-300 outline-none cursor-pointer"
                      >
                        <option value="0.5" className="bg-[#12132A] text-white">0.5x</option>
                        <option value="1" className="bg-[#12132A] text-white">1.0x</option>
                        <option value="1.5" className="bg-[#12132A] text-white">1.5x</option>
                        <option value="2" className="bg-[#12132A] text-white">2.0x</option>
                      </select>
                    </div>

                    {/* Cinema Mode */}
                    <button
                      onClick={() => setIsCinemaMode(!isCinemaMode)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all duration-300 ${
                        isCinemaMode
                          ? 'bg-[#FF4B91]/10 border-[#FF4B91]/35 text-[#FF4B91] shadow-lg shadow-pink-500/5'
                          : 'bg-[#12132A] border-zinc-800/40 text-[#A0A4C0] hover:text-white'
                      }`}
                    >
                      Cinema Mode
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <AiDisclaimer compact className="px-1" />

          {/* Action complete block */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#181930] border border-zinc-800/40 hover:border-[#4B8BF5]/25 transition-colors duration-300">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-xl border ${isCompleted ? 'bg-[#00E5A3]/10 border-[#00E5A3]/30 text-[#00E5A3]' : 'bg-[#12132A] border-zinc-800/40 text-zinc-500'}`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">
                  {isCompleted ? 'Lesson Completed!' : 'Mark Lesson as Complete'}
                </h4>
                <p className="text-[11px] text-[#A0A4C0] font-medium">
                  Completing lessons contributes to streak days and unlocks badges.
                </p>
              </div>
            </div>

            <button
              onClick={handleMarkComplete}
              disabled={isCompleted}
              className={`px-5 py-2.5 font-bold text-xs rounded-xl transition-all duration-300 ${
                isCompleted
                  ? 'bg-[#00E5A3]/10 border border-[#00E5A3]/20 text-[#00E5A3] cursor-default'
                  : 'bg-[#4B8BF5] hover:bg-[#4B8BF5]/90 text-white hover:shadow-card-glow'
              }`}
            >
              {isCompleted ? 'Completed ✓' : 'Complete Lesson'}
            </button>
          </div>

          {/* Tabs header */}
          <div className="flex border-b border-zinc-800/40">
            {(['overview', 'resources', 'notes', 'quiz'] as const).map((tab) => {
              if (tab === 'quiz' && !activeLesson.quiz) return null;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3.5 px-6 font-bold text-sm border-b-2 transition-all capitalize -mb-px ${
                    activeTab === tab
                      ? 'border-[#4B8BF5] text-[#4B8BF5]'
                      : 'border-transparent text-[#A0A4C0] hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Tab Contents */}
          <div className="p-2 min-h-[160px]">
            {/* 1. Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <InstructorAvatar
                    icon={celebrity.professionIcon}
                    accentColor={celebrity.accentColor}
                    size="xs"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white">{celebrity.name}</h4>
                    <p className="text-[10px] text-[#A0A4C0]">{celebrity.role}</p>
                  </div>
                </div>
                <p className="text-[#A0A4C0] text-sm leading-relaxed">
                  {activeLesson.description}
                </p>
                <div className="p-4 rounded-xl bg-[#12132A] border border-zinc-800/40 text-xs text-[#A0A4C0] space-y-2">
                  <span className="font-bold text-zinc-300 uppercase tracking-wider text-[10px] flex items-center">
                    <Info className="w-3.5 h-3.5 mr-1 text-[#FF7A00]" /> Syllabus Context
                  </span>
                  <p>{course.longDescription}</p>
                </div>
              </div>
            )}

            {/* 2. Resources */}
            {activeTab === 'resources' && (
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase text-zinc-500 tracking-wider">Downloadable Lesson Files</h4>
                {activeLesson.resources && activeLesson.resources.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeLesson.resources.map((res, i) => (
                      <button
                        key={i}
                        onClick={() => alert(`Mocking download of "${res}"...`)}
                        className="p-4 rounded-xl bg-[#181930] hover:bg-[#1E2040] border border-zinc-800/40 hover:border-[#4B8BF5]/35 text-left flex items-center space-x-3 group transition-all duration-300"
                      >
                        <div className="p-2 rounded-lg bg-[#12132A] group-hover:bg-[#4B8BF5]/10 group-hover:text-[#4B8BF5] transition-colors">
                          <FileText className="w-4 h-4 text-[#A0A4C0] group-hover:text-[#4B8BF5]" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-bold text-sm text-white truncate">{res}</span>
                          <span className="block text-[10px] text-[#A0A4C0]">2.4 MB • PDF / Document</span>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#A0A4C0] text-sm">No downloadable files are available for this lesson.</p>
                )}
              </div>
            )}

            {/* 3. Notes */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-xs uppercase text-zinc-500 tracking-wider">My Notebook</h4>
                  <span className="text-[10px] text-zinc-500 italic">Saved automatically in browser</span>
                </div>
                <textarea
                  value={notesText}
                  onChange={(e) => handleSaveNotes(e.target.value)}
                  placeholder="Draft your notes, key formulas, or insights from the lesson here..."
                  className="w-full h-44 p-4 rounded-2xl bg-[#12132A] border border-zinc-800/50 text-sm text-zinc-100 placeholder-zinc-550 focus:outline-none focus:border-[#4B8BF5]/50 focus:ring-1 focus:ring-[#4B8BF5]/20"
                />
              </div>
            )}

            {/* 4. Quiz */}
            {activeTab === 'quiz' && activeLesson.quiz && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-zinc-800/40 pb-4">
                  <h4 className="font-bold text-xs uppercase text-zinc-500 tracking-wider">Lesson Quiz Challenge</h4>
                  {quizScore !== null && (
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${quizScore === 100 ? 'bg-[#00E5A3]/10 text-[#00E5A3]' : 'bg-[#FF7A00]/10 text-[#FF7A00]'}`}>
                      SCORE: {quizScore}%
                    </span>
                  )}
                </div>

                <div className="space-y-6">
                  {activeLesson.quiz.map((q, qIdx) => {
                    return (
                      <div key={qIdx} className="space-y-3">
                        <h5 className="font-bold text-sm text-white flex items-start">
                          <span className="text-zinc-500 mr-2">{qIdx + 1}.</span>
                          <span>{q.question}</span>
                        </h5>
                        
                        <div className="grid grid-cols-1 gap-2.5">
                          {q.options.map((option, oIdx) => {
                            const isOptionSelected = selectedAnswers[qIdx] === oIdx;
                            let optionClass = 'bg-[#12132A] border-zinc-800/40 hover:border-zinc-700 hover:bg-[#1E2040]';
                            
                            if (quizSubmitted) {
                              if (oIdx === q.correctAnswer) {
                                optionClass = 'bg-[#00E5A3]/10 border-[#00E5A3]/40 text-[#00E5A3]';
                              } else if (isOptionSelected) {
                                optionClass = 'bg-[#FF4B91]/10 border-[#FF4B91]/40 text-[#FF4B91]';
                              } else {
                                optionClass = 'bg-[#12132A]/40 border-zinc-800/40 text-zinc-600';
                              }
                            } else if (isOptionSelected) {
                              optionClass = 'bg-[#4B8BF5]/10 border-[#4B8BF5]/55 text-[#4B8BF5]';
                            }

                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleQuizAnswer(qIdx, oIdx)}
                                disabled={quizSubmitted}
                                className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-all duration-300 ${optionClass}`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex space-x-3 border-t border-zinc-800/40 pt-6">
                  {!quizSubmitted ? (
                    <button
                      onClick={handleSubmitQuiz}
                      className="px-6 py-3 bg-[#4B8BF5] hover:bg-[#4B8BF5]/90 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/10 transition-all duration-300"
                    >
                      Submit Quiz
                    </button>
                  ) : (
                    <button
                      onClick={handleResetQuiz}
                      className="px-5 py-3 bg-[#12132A] hover:bg-[#1E2040] text-[#A0A4C0] hover:text-white font-bold text-xs rounded-xl flex items-center space-x-2 transition-all duration-300 border border-zinc-800/40"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retake Quiz</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Syllabus Playlists */}
        {!isCinemaMode && (
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-[#A0A4C0] font-bold uppercase text-[10px] tracking-widest">Syllabus Playlist</h2>
            
            <div className="bg-[#181930] rounded-2xl border border-zinc-800/40 divide-y divide-zinc-800/30 overflow-hidden shadow-lg">
              {course.syllabus.map((section, sIdx) => (
                <div key={sIdx} className="p-4 space-y-3">
                  <h3 className="font-bold text-xs text-[#FF4B91] uppercase tracking-wide truncate">{section.title}</h3>
                  
                  <div className="space-y-2">
                    {section.lessons.map((lesson) => {
                      const isCurrent = lesson.id === activeLesson.id;
                      const isLessonDone = user.completedLessons.includes(lesson.id);

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => setActiveLesson(lesson.id)}
                          className={`w-full text-left p-3 rounded-xl border flex items-center gap-3 transition-all duration-300 ${
                            isCurrent
                              ? 'bg-[#1E2040] border-[#FF7A00]/30 text-[#FF7A00] font-bold'
                              : 'bg-[#12132A]/60 border-transparent hover:bg-[#1E2040] text-zinc-300 hover:text-white'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center border transition-all ${
                            isLessonDone
                              ? 'bg-[#00E5A3] border-transparent text-zinc-950 font-bold text-xs'
                              : isCurrent
                              ? 'border-[#FF7A00] text-[#FF7A00] text-xs'
                              : 'border-zinc-700 text-zinc-500 text-xs'
                          }`}>
                            {isLessonDone ? '✓' : ''}
                          </div>
                          
                          <div className="flex-grow min-w-0">
                            <h4 className="font-bold text-xs truncate leading-tight">{lesson.title}</h4>
                            <span className="block text-[10px] text-[#A0A4C0] mt-1 font-semibold">{lesson.duration}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
