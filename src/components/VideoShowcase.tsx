import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface VideoShowcaseProps {
  src: string;
  poster: string;
  badge: string;
  title: string;
  subtitle: string;
  duration: string;
  playLabel: string;
  conceptualNote: string;
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  src,
  poster,
  badge,
  title,
  subtitle,
  duration,
  playLabel,
  conceptualNote,
}) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="video-card">
      {!playing ? (
        <div
          className="video-poster-wrap"
          onClick={() => setPlaying(true)}
          role="button"
          tabIndex={0}
          aria-label={`${playLabel}: ${title}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setPlaying(true);
            }
          }}
        >
          <img src={poster} alt={title} loading="lazy" />
          <div className="video-play-btn" aria-hidden="true">
            <Play size={30} fill="currentColor" style={{ marginInlineStart: 3 }} />
          </div>
          <span className="video-duration-pill">{duration}</span>
        </div>
      ) : (
        <video
          className="video-el"
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
      )}
      <div className="video-caption">
        <span className="video-badge">{badge}</span>
        <div className="video-title">{title}</div>
        <div className="video-sub">{subtitle}</div>
        <div className="video-sub" style={{ fontSize: '0.76rem', opacity: 0.72, marginTop: 2 }}>
          {conceptualNote}
        </div>
      </div>
    </div>
  );
};
