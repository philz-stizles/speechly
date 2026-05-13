import { RefObject } from 'react';

type Props = {
  audioRef: RefObject<HTMLAudioElement>;
  progressRef: RefObject<HTMLInputElement>;
};

const ProgressBar = ({ audioRef, progressRef }: Props) => {

  const handleProgressChange = () => {
    console.log(audioRef?.current?.play);
    console.log(progressRef?.current?.value);
  };

  return (
    <div className="progress">
      <span className="time current">00:00</span>
      <input
        ref={progressRef}
        type="range"
        defaultValue="0"
        onChange={handleProgressChange}
      />
      <span className="time">03:34</span>
    </div>
  );
};

export default ProgressBar;
