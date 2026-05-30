import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Leaf, Sparkles, Wind, Hammer } from "lucide-react";

export default function SoundscapePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [ambientType, setAmbientType] = useState<"breeze" | "forest" | "chisel">("breeze");
  const [volume, setVolume] = useState<number>(0.2);

  // Audio nodes refs to handle updates
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioWorkletNode | ScriptProcessorNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const chimeIntervalRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      stopSound();
    };
  }, []);

  // Update volume gain in real-time
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.linearRampToValueAtTime(volume, audioCtxRef.current.currentTime + 0.1);
    }
  }, [volume]);

  // Adjust filters depending on the chosen nature atmosphere
  useEffect(() => {
    if (filterNodeRef.current && audioCtxRef.current) {
      const targetFreq = ambientType === "breeze" 
        ? 340 
        : ambientType === "forest" 
        ? 550 
        : 880;
      filterNodeRef.current.frequency.exponentialRampToValueAtTime(targetFreq, audioCtxRef.current.currentTime + 0.8);
    }
  }, [ambientType]);

  const startSound = async () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;

      const audioCtx = new AudioCtxClass();
      audioCtxRef.current = audioCtx;

      // Master output gain
      const masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(volume, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
      gainNodeRef.current = masterGain;

      // 1. Procedural Wind Sound Generator (Low-pass brown noise)
      // Since AudioWorklet requires external file registration, a simple ScriptProcessorNode is highly robust & compliant across older/newer browsers for retro synthesis.
      const bufferSize = 2 * audioCtx.sampleRate;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Generate Brownian noise for wind gust feel
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // Amplify slightly
      }

      const noiseSource = audioCtx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      // Filter to simulate low wind currents
      const lowpass = audioCtx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(ambientType === "breeze" ? 340 : 550, audioCtx.currentTime);
      lowpass.Q.setValueAtTime(4, audioCtx.currentTime);

      noiseSource.connect(lowpass);
      lowpass.connect(masterGain);
      noiseSource.start(0);
      noiseNodeRef.current = noiseSource as any;
      filterNodeRef.current = lowpass;

      // Low frequency oscillator to simulate natural wind gusts
      const lfo = audioCtx.createOscillator();
      lfo.frequency.setValueAtTime(0.08, audioCtx.currentTime); // 12 seconds loop
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(150, audioCtx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(lowpass.frequency);
      lfo.start(0);

      // 2. Artisanal Chisel Tappings (Wood resonances)
      const triggerChiselTap = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === "suspended") return;
        
        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const tapGain = audioCtxRef.current.createGain();

        // High frequency direct metallic/woody mallet ring
        osc.type = "sine";
        // Slightly randomized frequency corresponding to a seasoning board resonance
        const resonanceFreq = 800 + Math.random() * 400;
        osc.frequency.setValueAtTime(resonanceFreq, now);

        tapGain.gain.setValueAtTime(0, now);
        tapGain.gain.linearRampToValueAtTime(0.12, now + 0.01);
        tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3); // Quick decay

        osc.connect(tapGain);
        tapGain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 0.35);
      };

      // Set up periodic taps (Every 4 to 8 seconds randomly to feel like a distant living workspace)
      chimeIntervalRef.current = setInterval(() => {
        if (Math.random() > 0.3) {
          triggerChiselTap();
        }
      }, 5000);

      setIsPlaying(true);
    } catch (e) {
      console.warn("Soundscape failed to initiate directly", e);
    }
  };

  const stopSound = () => {
    if (chimeIntervalRef.current) {
      clearInterval(chimeIntervalRef.current);
      chimeIntervalRef.current = null;
    }
    try {
      if (noiseNodeRef.current) {
        (noiseNodeRef.current as any).stop?.();
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    } catch (err) {
      // already stopped or cleaned up
    }
    audioCtxRef.current = null;
    gainNodeRef.current = null;
    noiseNodeRef.current = null;
    filterNodeRef.current = null;
    setIsPlaying(false);
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopSound();
    } else {
      startSound();
    }
  };

  return (
    <div className="bg-editorial-stone/40 backdrop-blur-md border border-editorial-text/25 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      {/* Intro info */}
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-none border ${
          isPlaying 
            ? "bg-editorial-text text-white animate-pulse border-editorial-text" 
            : "bg-editorial-bg text-editorial-accent border-editorial-text/15"
        }`}>
          {isPlaying ? <Wind className="w-4 h-4 text-editorial-accent" /> : <Leaf className="w-4 h-4" />}
        </div>
        <div>
          <span className="text-[10px] tracking-widest text-editorial-accent uppercase font-bold block flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-editorial-accent" /> SHOWROOM ATMOSPHERE
          </span>
          <h4 className="font-serif text-sm font-bold text-editorial-text leading-tight">
            Hyderabad Workshop Ambient Sound
          </h4>
          <p className="text-[9px] text-editorial-muted font-light leading-relaxed">
            Listen to the soothing natural wind of our curing seasoning yard & gentle wood hand-chisel tapping.
          </p>
        </div>
      </div>

      {/* Atmospheric controls */}
      <div className="flex flex-wrap items-center gap-3.5">
        <div className="flex bg-editorial-bg border border-editorial-text/10 p-1">
          <button
            onClick={() => setAmbientType("breeze")}
            className={`px-2.5 py-1 text-[8px] sm:text-[9px] uppercase tracking-wider font-bold transition-all rounded-none ${
              ambientType === "breeze" 
                ? "bg-editorial-text text-white" 
                : "text-editorial-text hover:bg-editorial-gray/60"
            }`}
          >
            Workshop Breeze
          </button>
          <button
            onClick={() => setAmbientType("forest")}
            className={`px-2.5 py-1 text-[8px] sm:text-[9px] uppercase tracking-wider font-bold transition-all rounded-none ${
              ambientType === "forest" 
                ? "bg-editorial-text text-white" 
                : "text-editorial-text hover:bg-editorial-gray/60"
            }`}
          >
            Sindh Woods
          </button>
          <button
            onClick={() => setAmbientType("chisel")}
            className={`px-2.5 py-1 text-[8px] sm:text-[9px] uppercase tracking-wider font-bold transition-all rounded-none ${
              ambientType === "chisel" 
                ? "bg-editorial-text text-white" 
                : "text-editorial-text hover:bg-editorial-gray/60"
            }`}
          >
            Hand Chisel Tap
          </button>
        </div>

        {/* Volume Slider */}
        {isPlaying && (
          <div className="flex items-center gap-2">
            <VolumeX className="w-3 h-3 text-editorial-muted" />
            <input
              type="range"
              min="0"
              max="0.4"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 h-1 bg-editorial-gray accent-editorial-accent cursor-pointer"
              aria-label="Atmosphere Volume"
            />
            <Volume2 className="w-3 h-3 text-editorial-muted" />
          </div>
        )}

        {/* Master Play Switch */}
        <button
          onClick={toggleSound}
          className={`px-4 py-2 text-[10px] tracking-widest font-bold uppercase transition-all rounded-none cursor-pointer flex items-center gap-1.5 ${
            isPlaying 
              ? "bg-[#D9534F] text-white hover:bg-red-700" 
              : "bg-editorial-text text-white hover:bg-editorial-accent"
          }`}
        >
          {isPlaying ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-white" /> Mute Atmosphere
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-white" /> Play Soundscape
            </>
          )}
        </button>
      </div>
    </div>
  );
}
