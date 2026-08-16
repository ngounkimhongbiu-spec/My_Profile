import React, { createContext, useContext, useState, useEffect } from 'react';
import { sfx } from '../utils/sfx';

const SoundContext = createContext({
  isMuted: false,
  toggleSound: () => {},
  playHover: () => {},
  playClick: () => {},
  playPop: () => {},
  playWhoosh: () => {},
  playSuccess: () => {},
  playChatSend: () => {},
  playChatReceive: () => {},
  playToggle: () => {},
});

export const SoundProvider = ({ children }) => {
  const [isMuted, setIsMuted] = useState(sfx.isMuted);

  useEffect(() => {
    const unsubscribe = sfx.subscribe((muted) => {
      setIsMuted(muted);
    });
    return unsubscribe;
  }, []);

  const toggleSound = () => {
    const nextState = sfx.toggleMute();
    setIsMuted(nextState);
  };

  const value = {
    isMuted,
    toggleSound,
    playHover: (freq) => sfx.playHover(freq),
    playClick: () => sfx.playClick(),
    playPop: () => sfx.playPop(),
    playWhoosh: () => sfx.playWhoosh(),
    playSuccess: () => sfx.playSuccess(),
    playChatSend: () => sfx.playChatSend(),
    playChatReceive: () => sfx.playChatReceive(),
    playToggle: () => sfx.playToggle(),
  };

  return (
    <SoundContext.Provider value={value}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);
export default SoundContext;
