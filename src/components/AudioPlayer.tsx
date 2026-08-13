import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseSourceRef = useRef<AudioBufferSourceNode | null>(null);

  // Synthesize soft ocean waves sound via Web Audio API without needing external files
  const toggleAudio = () => {
    if (isPlaying) {
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.linearRampToValueAtTime(0.001, audioCtxRef.current?.currentTime || 0 + 1);
        setTimeout(() => {
          noiseSourceRef.current?.stop();
          setIsPlaying(false);
        }, 1000);
      } else {
        setIsPlaying(false);
      }
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Create 5 seconds of pink noise for gentle wave simulation
        const bufferSize = ctx.sampleRate * 5;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
          data[i] *= 0.04; // low volume
          b6 = white * 0.115926;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        // Filter for ocean wave frequency modulation
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(300, ctx.currentTime);

        // Modulate filter frequency to simulate waves coming in and out
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // 12 seconds wave cycle

        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(250, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        const mainGain = ctx.createGain();
        mainGain.gain.setValueAtTime(0.01, ctx.currentTime);
        mainGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 2); // smooth fade in

        noise.connect(filter);
        filter.connect(mainGain);
        mainGain.connect(ctx.destination);

        lfo.start();
        noise.start();

        gainNodeRef.current = mainGain;
        noiseSourceRef.current = noise;
        setIsPlaying(true);
      } catch (err) {
        console.warn('Web Audio error:', err);
      }
    }
  };

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  return (
    <button
      onClick={toggleAudio}
      title={isPlaying ? "Mutar áudio ambiente do mar" : "Ouvir som do mar do resort"}
      className="flex items-center gap-2.5 px-3.5 py-2 rounded-full glass-panel hover:bg-[#C5A059]/20 transition-all text-xs tracking-wider uppercase font-medium text-[#EAE6DF] border border-[#C5A059]/30 shadow-lg cursor-pointer group"
    >
      <div className="relative flex items-center justify-center">
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
            </span>
          </>
        ) : (
          <VolumeX className="w-4 h-4 text-[#C5A059]/70 group-hover:text-[#D4AF37]" />
        )}
      </div>
      <span className="hidden sm:inline font-cinzel text-[10px] tracking-widest text-[#D4AF37]">
        {isPlaying ? 'Som do Mar : Ativo' : 'Som do Mar'}
      </span>
    </button>
  );
};
