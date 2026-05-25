import type { HeaderDropdownItem } from '../components/HeaderDropdown';

export const MOCK_MESSAGES: HeaderDropdownItem[] = [
  {
    id: 'msg-1',
    title: 'AI-Virat Kohli',
    body: 'Great progress on CSS Flexbox! Try the next lesson on Grid layouts.',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 'msg-2',
    title: 'LearnWithStars Support',
    body: 'Your account is active. Reply here anytime for help with courses.',
    time: 'Yesterday',
    unread: true,
  },
  {
    id: 'msg-3',
    title: 'AI-Sachin Tendulkar',
    body: 'Python basics quiz scored 85% — review variables before lesson 3.',
    time: '3 days ago',
  },
];

export const MOCK_NOTIFICATIONS: HeaderDropdownItem[] = [
  {
    id: 'notif-1',
    title: 'New badge unlocked',
    body: 'You earned First Steps for enrolling in your first course.',
    time: '1 hour ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Lesson reminder',
    body: 'Resume React Fundamentals — you are 40% through the course.',
    time: 'Today',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Instructor tip',
    body: 'Switch instructors anytime from the lesson player to hear a new AI voice.',
    time: '2 days ago',
  },
];
