import React, { useState } from 'react';
import { Camera, Film, Image as ImageIcon, Play } from 'lucide-react';

interface WireframeMediaBoxProps {
  label: string;
  sublabel?: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | '3:4' | '21:9' | 'auto';
  mediaType?: 'photo' | 'video' | 'map' | 'crest' | 'poster';
  duration?: string;
  imageSrc?: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

export const WireframeMediaBox: React.FC<WireframeMediaBoxProps> = ({
  label,
  sublabel,
  aspectRatio = '16:9',
  mediaType = 'photo',
  duration,
  imageSrc,
  className = '',
  children,
  onClick,
}) => {
  const [imgError, setImgError] = useState(false);

  const aspectClasses: Record<string, string> = {
    '16:9': 'aspect-video',
    '21:9': 'aspect-[21/9]',
    '4:3': 'aspect-[4/3]',
    '1:1': 'aspect-square',
    '3:4': 'aspect-[3/4]',
    auto: '',
  };

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl bg-zinc-100 select-none ${
        aspectClasses[aspectRatio]
      } ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      {imageSrc && !imgError && (
        <img
          src={imageSrc}
          alt={label}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      )}

      {(children || mediaType === 'video') && imageSrc && !imgError && (
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-zinc-950/20 to-transparent pointer-events-none" />
      )}

      {duration && (
        <div className="absolute bottom-3 right-3 z-20 bg-zinc-950/75 backdrop-blur-md text-white text-[11px] font-mono px-2 py-0.5 rounded-md">
          {duration}
        </div>
      )}

      {(!imageSrc || imgError || children) && (
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center">
          {children ? (
            children
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-white/95 border border-zinc-200 flex items-center justify-center mb-2 text-zinc-700 shadow-xs group-hover:scale-105 group-hover:bg-zinc-950 group-hover:text-white transition-all">
                {mediaType === 'video' ? (
                  <Play className="w-4 h-4 ml-0.5" />
                ) : mediaType === 'poster' ? (
                  <ImageIcon className="w-4 h-4" />
                ) : mediaType === 'crest' ? (
                  <Film className="w-4 h-4" />
                ) : (
                  <Camera className="w-4 h-4" />
                )}
              </div>
              <p className="text-xs font-medium text-zinc-600 max-w-xs">
                {sublabel || label}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};
