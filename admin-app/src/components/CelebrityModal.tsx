import { useEffect, useState } from 'react';
import { ModalShell } from '@learnwithstars/shared-ui';
import type { AI_Teacher, ProfessionIconId } from '../data/mockData';
import { useAdminStore } from '../store/adminStore';

interface CelebrityModalProps {
  teacher?: AI_Teacher;
  onClose: () => void;
}

const PROFESSION_OPTIONS: { id: ProfessionIconId; label: string }[] = [
  { id: 'trophy', label: 'Sports / Coach' },
  { id: 'code', label: 'Developer / Web' },
  { id: 'zap', label: 'Full-stack / Energy' },
  { id: 'film', label: 'Entertainment / MERN' },
  { id: 'landmark', label: 'Leadership / Data' },
];

export const CelebrityModal: React.FC<CelebrityModalProps> = ({ teacher, onClose }) => {
  const { addTeacher, updateTeacher } = useAdminStore();
  const isEdit = Boolean(teacher);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [professionIcon, setProfessionIcon] = useState<ProfessionIconId>('code');
  const [backgroundImage, setBackgroundImage] = useState('');
  const [bio, setBio] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(4.9);
  const [accentColor, setAccentColor] = useState('#FF7A00');

  useEffect(() => {
    if (teacher) {
      setName(teacher.name);
      setRole(teacher.role);
      setProfessionIcon(teacher.professionIcon ?? 'code');
      setBackgroundImage(teacher.backgroundImage);
      setBio(teacher.bio);
      setQuote(teacher.quote);
      setRating(teacher.rating);
      setAccentColor(teacher.accentColor);
    }
  }, [teacher]);

  const valid =
    name.trim() &&
    role.trim() &&
    backgroundImage.trim() &&
    bio.trim() &&
    quote.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const payload = {
      name: name.trim(),
      role: role.trim(),
      avatar: '',
      professionIcon,
      backgroundImage: backgroundImage.trim(),
      bio: bio.trim(),
      quote: quote.trim(),
      rating,
      accentColor: accentColor.trim() || '#FF7A00',
    };
    if (isEdit && teacher) {
      updateTeacher(teacher.id, payload);
    } else {
      addTeacher(payload);
    }
    onClose();
  };

  return (
    <ModalShell title={isEdit ? 'Edit Celebrity' : 'Add Celebrity'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="p-4 space-y-3">
        <input
          placeholder="Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        />
        <input
          placeholder="Role *"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        />
        <label className="block text-xs text-zinc-400 font-semibold uppercase tracking-wider">
          Profession icon *
        </label>
        <select
          value={professionIcon}
          onChange={(e) => setProfessionIcon(e.target.value as ProfessionIconId)}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        >
          {PROFESSION_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
        <input
          placeholder="Background image URL *"
          value={backgroundImage}
          onChange={(e) => setBackgroundImage(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        />
        <textarea
          placeholder="Bio *"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        />
        <input
          placeholder="Quote *"
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        />
        <input
          type="number"
          step="0.01"
          min={0}
          max={5}
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        />
        <input
          type="text"
          placeholder="Accent color (hex)"
          value={accentColor}
          onChange={(e) => setAccentColor(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
        />
        <button
          type="submit"
          disabled={!valid}
          className="w-full py-2.5 rounded-xl font-semibold text-white bg-[#FF7A00] disabled:opacity-40"
        >
          {isEdit ? 'Save' : 'Create'}
        </button>
      </form>
    </ModalShell>
  );
};
