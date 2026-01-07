'use client';

import { Star } from 'lucide-react';

interface RatingInputProps {
  value: number;
  onChange: (value: number) => void;
  maxRating?: number;
  label: string;
}

export function RatingInput({
  value,
  onChange,
  maxRating = 10,
  label,
}: RatingInputProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        <span className="text-lg font-bold text-emerald-400">{value}점</span>
      </div>
      <div className="flex gap-1 flex-wrap">
        {Array.from({ length: maxRating }, (_, i) => i + 1).map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            className={`star-btn p-1.5 rounded-lg transition-all duration-200 ${
              rating <= value
                ? 'text-amber-400 bg-amber-500/20'
                : 'text-slate-600 hover:text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            <Star
              className="w-5 h-5"
              fill={rating <= value ? 'currentColor' : 'none'}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

