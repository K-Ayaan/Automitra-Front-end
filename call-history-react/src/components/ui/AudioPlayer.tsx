import { useEffect, useRef, useState } from 'react';
import { MoreVerticalIcon, PauseIcon, PlayIcon, VolumeIcon } from '../icons';
import { formatDuration } from '../../utils/format';
import './AudioPlayer.css';

export interface AudioPlayerProps {
  src?: string;
  /** Shown before metadata loads, and used when there is no `src` to play. */
  duration?: number;
  /** Handler for the overflow button; the button is hidden when omitted. */
  onMoreClick?: () => void;
  label?: string;
}

/**
 * Compact audio scrubber for call recordings. Wraps a real `<audio>` element, so
 * playback, seeking and duration are live rather than decorative.
 */
export function AudioPlayer({
  src,
  duration = 0,
  onMoreClick,
  label = 'Call recording',
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [muted, setMuted] = useState(false);
  const [loadedDuration, setLoadedDuration] = useState(duration);

  useEffect(() => {
    setLoadedDuration(duration);
  }, [duration]);

  const total = loadedDuration || duration;
  const progress = total > 0 ? Math.min(100, (currentTime / total) * 100) : 0;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio || !src) return;
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  };

  const seek = (value: number) => {
    setCurrentTime(value);
    if (audioRef.current) audioRef.current.currentTime = value;
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (audioRef.current) audioRef.current.muted = next;
  };

  return (
    <div className="am-audio" role="group" aria-label={label}>
      {src && (
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setCurrentTime(0);
          }}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => {
            const value = event.currentTarget.duration;
            if (Number.isFinite(value)) setLoadedDuration(value);
          }}
        />
      )}

      <button
        type="button"
        className="am-audio__play"
        onClick={toggle}
        disabled={!src}
        aria-label={playing ? 'Pause recording' : 'Play recording'}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>

      <span className="am-audio__time">
        {formatDuration(currentTime)} / {formatDuration(total)}
      </span>

      <span className="am-audio__track">
        <span className="am-audio__fill" style={{ width: `${progress}%` }} />
        <input
          type="range"
          className="am-audio__range"
          min={0}
          max={total || 0}
          step={0.1}
          value={currentTime}
          onChange={(event) => seek(Number(event.target.value))}
          disabled={!src}
          aria-label="Seek"
        />
      </span>

      <button
        type="button"
        className="am-audio__control"
        onClick={toggleMute}
        aria-label={muted ? 'Unmute' : 'Mute'}
        aria-pressed={muted}
      >
        <VolumeIcon size={16} />
      </button>

      {onMoreClick && (
        <button
          type="button"
          className="am-audio__control"
          onClick={onMoreClick}
          aria-label="Recording options"
        >
          <MoreVerticalIcon size={16} />
        </button>
      )}
    </div>
  );
}
