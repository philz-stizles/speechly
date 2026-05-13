import { useRef, useState } from 'react';
import { Controls, ProgressBar, Track } from '..';
import { tracks } from '../../data/tracks';

const AudioPlayer = () => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [currentTrack, setCurrentTrack] = useState(tracks[trackIndex]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressRef = useRef<HTMLInputElement | null>(null);

  return (
    <div>
      <div>
        <Track currentTrack={currentTrack} audioRef={audioRef} />
        <Controls
          audioRef={audioRef}
          {...{ tracks, trackIndex, setTrackIndex, setCurrentTrack }}
        />
        <ProgressBar progressRef={progressRef} audioRef={audioRef} />
      </div>
    </div>
  );
};

export default AudioPlayer;
