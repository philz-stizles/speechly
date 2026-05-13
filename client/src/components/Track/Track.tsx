import { RefObject } from 'react';
import { ITrack } from '../../models/ITrack';

type Props = {
  currentTrack: ITrack;
  audioRef: RefObject<HTMLAudioElement>;
};

const Track = ({ currentTrack, audioRef }: Props) => {
  return (
    <div>
      <audio src={currentTrack.src} ref={audioRef} />
    </div>
  );
};

export default Track;
