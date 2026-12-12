"use client";

import { useEffect, useRef, useState } from "react";

type Sound = "off" | "starting" | "playing" | "paused" | "ended" | "error";

const soundLabels: Record<Sound, string> = {
  off: "Play Ghana’s national anthem",
  starting: "Cancel anthem playback",
  playing: "Mute and pause the anthem",
  paused: "Resume the anthem",
  ended: "Replay the anthem",
  error: "Retry anthem playback",
};

const control = "grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-sender-blue";

function AnthemControl() {
  const audio = useRef<HTMLAudioElement>(null);
  const gain = useRef<GainNode | null>(null);
  const fade = useRef(0);
  const attempt = useRef(0);
  const [sound, setSound] = useState<Sound>("off");

  useEffect(() => {
    const player = audio.current!;
    function stop() {
      attempt.current++;
      cancelAnimationFrame(fade.current);
      player.pause();
    }
    function hide() {
      if (document.hidden) stop();
    }
    window.addEventListener("pagehide", stop);
    document.addEventListener("visibilitychange", hide);
    return () => {
      window.removeEventListener("pagehide", stop);
      document.removeEventListener("visibilitychange", hide);
      stop();
      if (gain.current) {
        gain.current.disconnect();
        void (gain.current.context as AudioContext).close();
        gain.current = null;
      }
      player.removeAttribute("src");
      player.load();
    };
  }, []);

  function ramp(target: number, duration: number) {
    const player = audio.current!;
    cancelAnimationFrame(fade.current);
    const start = performance.now();
    const initial = gain.current?.gain.value ?? player.volume;
    function step(now: number) {
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      const level = initial + (target - initial) * progress;
      if (gain.current) gain.current.gain.value = level;
      else player.volume = level;
      if (progress < 1) fade.current = requestAnimationFrame(step);
      else if (!target) player.pause();
    }
    fade.current = requestAnimationFrame(step);
  }

  function toggle() {
    const player = audio.current!;
    const id = ++attempt.current;
    cancelAnimationFrame(fade.current);
    if (sound === "starting") {
      player.pause();
      setSound("paused");
      return;
    }
    if (!player.paused) {
      ramp(0, 320);
      return;
    }
    if (!player.src || player.error) player.src = "/audio/ghana-national-anthem.mp3";
    if (player.ended) player.currentTime = 0;
    setSound("starting");
    function failed() {
      if (id !== attempt.current) return;
      player.pause();
      setSound("error");
    }
    try {
      player.volume = 0;
      // Some mobile browsers reserve media volume for the hardware buttons.
      if (player.volume !== 0 && !gain.current) {
        const context = new AudioContext();
        gain.current = context.createGain();
        context.createMediaElementSource(player).connect(gain.current).connect(context.destination);
      }
      if (gain.current) {
        gain.current.gain.value = 0;
        void (gain.current.context as AudioContext).resume().catch(failed);
      }
      void player.play().catch(failed);
    } catch {
      failed();
    }
  }

  const active = sound === "playing";
  return (
    <>
      <audio ref={audio} preload="none"
        onPlaying={() => { setSound("playing"); ramp(0.25, 850); }}
        onPause={event => {
          cancelAnimationFrame(fade.current);
          if (!event.currentTarget.ended && !event.currentTarget.error) setSound(state => state === "error" ? state : "paused");
        }}
        onEnded={() => setSound("ended")}
        onError={() => setSound("error")} />
      <button type="button" className={control} title={soundLabels[sound]} aria-label={soundLabels[sound]} onClick={toggle}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {sound === "ended" ? <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/> : <>
            <path d="M3 9h4l5-4v14l-5-4H3z"/>
            {active ? <path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/> : <path d="m16 10 5 5m0-5-5 5"/>}
          </>}
        </svg>
      </button>
      <span role="status" className="absolute bottom-full right-2 rounded bg-ink px-2 text-sm text-white empty:hidden">
        {sound === "error" ? "Audio unavailable. Tap to retry." : sound === "starting" ? "Loading anthem…" : ""}
      </span>
    </>
  );
}

export function GhanaLandscape() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    const film = video.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    paused.current = preference.matches;
    function sync() {
      if (!visible || paused.current || document.hidden) film.pause();
      else void film.play().catch(() => setPlaying(false));
    }
    function motionChanged() {
      paused.current = preference.matches;
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(film);
    preference.addEventListener("change", motionChanged);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", motionChanged);
      document.removeEventListener("visibilitychange", sync);
      film.pause();
    };
  }, []);

  function toggleMotion() {
    const film = video.current!;
    paused.current = !film.paused;
    if (paused.current) film.pause();
    else void film.play().catch(() => setPlaying(false));
  }
  const label = playing ? "Pause animation" : "Play animation";
  return (
    <figure id="ghana-landscape" className="scroll-mt-24 w-full overflow-hidden rounded-2xl bg-charcoal">
      <div className="aspect-square bg-cover" style={{ backgroundImage: "url(/maps/connected-ghana.webp)" }}>
        <video ref={video} muted loop playsInline preload="none" poster="/maps/connected-ghana.webp"
          className={failed ? "invisible" : "block size-full"}
          aria-label="An illustration of our vision for Ghana. Delivery vans travel through a miniature landscape as gold lines connect communities."
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}>
          <source src="/maps/connected-ghana.webm" type="video/webm"/>
          <source src="/maps/connected-ghana.mp4" type="video/mp4" onError={() => setFailed(true)}/>
        </video>
      </div>
      <figcaption className="relative flex items-center gap-2 px-4 py-3 text-white">
        <span className="mr-auto text-sm font-semibold">Our goal is to reach all 16 regions.</span>
        {!failed && <button type="button" className={control} title={label} aria-label={label} onClick={toggleMotion}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M5 4h5v16H5zm9 0h5v16h-5z" : "M6 3v18l15-9z"}/>
          </svg>
        </button>}
        <AnthemControl />
      </figcaption>
    </figure>
  );
}
