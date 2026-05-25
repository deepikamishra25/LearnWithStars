import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { AI_Teacher } from '../data/mockData';
import { useAdminStore } from '../store/adminStore';

interface CelebrityModalProps {
  teacher?: AI_Teacher;
  onClose: () => void;
}

export const CelebrityModal: React.FC<CelebrityModalProps> = ({ teacher, onClose }) => {
  const { addTeacher, updateTeacher } = useAdminStore();
  const isEdit = Boolean(teacher);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [avatar, setAvatar] = useState('');
  const [backgroundImage, setBackgroundImage] = useState('');
  const [bio, setBio] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(4.9);

  useEffect(() => {
    if (teacher) {
      setName(teacher.name);
      setRole(teacher.role);
      setAvatar(teacher.avatar);
      setBackgroundImage(teacher.backgroundImage);
      setBio(teacher.bio);
      setQuote(teacher.quote);
      setRating(teacher.rating);
    }
  }, [teacher]);

  const valid =
    name.trim() &&
    role.trim() &&
    avatar.trim() &&
    backgroundImage.trim() &&
    bio.trim() &&
    quote.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const payload = {
      name: name.trim(),
      role: role.trim(),
      avatar: avatar.trim(),
      backgroundImage: backgroundImage.trim(),
      bio: bio.trim(),
      quote: quote.trim(),
      rating,
    };
    if (isEdit && teacher) {
      updateTeacher(teacher.id, payload);
    } else {
      addTeacher(payload);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-[#181930] border border-zinc-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <h2 className="text-lg font-semibold text-white">
            {isEdit ? 'Edit Celebrity' : 'Add Celebrity'}
          </h2>
          <button type="button" onClick={onClose} className="text-[#A0A4C0] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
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
          <input
            placeholder="Avatar URL *"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0D0E1A] border border-zinc-700 text-white text-sm"
          />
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
