"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";

interface HangingProfileProps {
  videoSrc?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function HangingProfile({ videoSrc }: HangingProfileProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<SVGLineElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const wakePhysicsRef = useRef<(() => void) | null>(null);
  const cleanupDragRef = useRef<(() => void) | null>(null);

  const [shouldLoadCover, setShouldLoadCover] = useState(false);
  const [coverReady, setCoverReady] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const gravity = 1.2;
  const ropeLength = 180;
  const damping = 0.995;

  const state = useRef({
    angle: 0,
    velocity: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
    dragDistance: 0,
    dragX: 0,
    dragY: 0,
    currentLength: ropeLength,
  });

  useEffect(() => {
    let animationFrameId = 0;
    let isVisible = false;

    const updatePhysics = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }

      if (!state.current.isDragging) {
        state.current.currentLength += (ropeLength - state.current.currentLength) * 0.1;

        const acceleration = (-gravity / state.current.currentLength) * Math.sin(state.current.angle);

        state.current.velocity += acceleration;
        state.current.velocity *= damping;
        state.current.angle += state.current.velocity;
      } else {
        const dx = state.current.dragX;
        const dy = Math.max(state.current.dragY, 10);

        const targetAngle = Math.atan2(dx, dy);
        let targetLength = Math.sqrt(dx * dx + dy * dy);

        if (targetLength > ropeLength) {
          targetLength = ropeLength + (targetLength - ropeLength) * 0.2;
        } else if (targetLength < ropeLength * 0.3) {
          targetLength = ropeLength * 0.3;
        }

        state.current.angle += (targetAngle - state.current.angle) * 0.4;
        state.current.currentLength += (targetLength - state.current.currentLength) * 0.4;
        state.current.velocity = 0;
      }

      const isResting =
        !state.current.isDragging &&
        Math.abs(state.current.angle) < 0.0005 &&
        Math.abs(state.current.velocity) < 0.00005 &&
        Math.abs(state.current.currentLength - ropeLength) < 0.1;

      if (isResting) {
        state.current.angle = 0;
        state.current.velocity = 0;
        state.current.currentLength = ropeLength;
      }

      if (boxRef.current && ropeRef.current) {
        const x = state.current.currentLength * Math.sin(state.current.angle);
        const y = state.current.currentLength * Math.cos(state.current.angle);

        ropeRef.current.setAttribute("x2", (150 + x).toString());
        ropeRef.current.setAttribute("y2", y.toString());

        boxRef.current.style.transform = `translate(${x}px, ${y}px) rotate(${-state.current.angle}rad)`;
      }

      animationFrameId = isResting ? 0 : requestAnimationFrame(updatePhysics);
    };

    const startLoop = () => {
      if (!isVisible || animationFrameId) return;
      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    wakePhysicsRef.current = startLoop;

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          setShouldLoadCover(true);
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0, rootMargin: "300px 0px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      wakePhysicsRef.current = null;
      cleanupDragRef.current?.();
      stopLoop();
      observer.disconnect();
    };
  }, []);

  // Close player on Escape and pause cleanly when closed
  useEffect(() => {
    if (!isPlayerOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPlayerOpen(false);
        setIsPlaying(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPlayerOpen]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!e.isPrimary || e.button !== 0) return;
    cleanupDragRef.current?.();
    state.current.isDragging = true;
    state.current.startX = e.clientX;
    state.current.startY = e.clientY;
    state.current.dragDistance = 0;

    if (boxRef.current) {
      boxRef.current.style.cursor = "grabbing";
    }

    const updateMousePos = (ev: PointerEvent) => {
      if (!containerRef.current) return;
      const dist = Math.hypot(ev.clientX - state.current.startX, ev.clientY - state.current.startY);
      state.current.dragDistance = Math.max(state.current.dragDistance, dist);

      const rect = containerRef.current.getBoundingClientRect();
      const originX = rect.width / 2;
      const originY = 0;

      state.current.dragX = ev.clientX - rect.left - originX;
      state.current.dragY = ev.clientY - rect.top - originY;
    };

    const handlePointerUp = () => {
      const wasClick = state.current.dragDistance < 6;
      state.current.isDragging = false;
      if (boxRef.current) {
        boxRef.current.style.cursor = "pointer";
      }
      window.removeEventListener("pointermove", updateMousePos);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      cleanupDragRef.current = null;

      if (wasClick && videoSrc) {
        setCurrentTime(0);
        setIsPlaying(false);
        setIsPlayerOpen(true);
      }
    };

    updateMousePos(e.nativeEvent as PointerEvent);

    window.addEventListener("pointermove", updateMousePos);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    cleanupDragRef.current = handlePointerUp;
    wakePhysicsRef.current?.();
  };

  const togglePlayPause = () => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    if (vid.paused || vid.ended) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const restartVideo = () => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    setCurrentTime(0);
    vid.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const toggleMute = () => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const closePlayer = () => {
    modalVideoRef.current?.pause();
    setIsPlaying(false);
    setIsPlayerOpen(false);
  };

  return (
    <>
      <div ref={containerRef} className="relative w-[300px] h-[380px] flex justify-center -mt-4">
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible">
          <line
            ref={ropeRef}
            x1="150"
            y1="0"
            x2="150"
            y2="180"
            stroke="currentColor"
            strokeWidth="3"
            className="text-foreground/20"
            strokeLinecap="round"
          />
          <circle cx="150" cy="0" r="5" fill="currentColor" className="text-foreground/40" />
          <circle cx="150" cy="0" r="2" fill="currentColor" className="text-background" />
        </svg>

        <div
          ref={boxRef}
          role="button"
          tabIndex={0}
          aria-label="Open Noble Singh intro video"
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && videoSrc) {
              e.preventDefault();
              setCurrentTime(0);
              setIsPlaying(false);
              setIsPlayerOpen(true);
            }
          }}
          onPointerDown={handlePointerDown}
          className="absolute top-0 flex flex-col gap-2.5 p-2.5 w-[280px] rounded-2xl bg-background/60 backdrop-blur-md border border-foreground/10 cursor-pointer shadow-2xl select-none group hover:bg-background/80 transition-colors duration-300"
          style={{
            left: "50%",
            marginLeft: "-140px",
            transformOrigin: "center top",
            transform: "translate(0px, 180px)",
            touchAction: "none",
          }}
        >
          {/* Static face cover frame — stays completely still until clicked */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-foreground/15 bg-foreground/5 flex flex-col items-center justify-center gap-1.5 pointer-events-none group-hover:border-primary/40 transition-colors duration-300">
            {videoSrc && shouldLoadCover ? (
              <video
                src={`${videoSrc}#t=1`}
                muted
                playsInline
                preload="metadata"
                onLoadedData={() => setCoverReady(true)}
                className={`w-full h-full object-cover object-[50%_18%] scale-[1.18] transition-opacity duration-500 ${
                  coverReady ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : null}

            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
              <div className="w-10 h-10 rounded-full border border-foreground/20 bg-background/90 text-foreground flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-background group-hover:border-primary">
                <Play className="w-4 h-4 ml-0.5" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-1 pointer-events-none">
            <span className="text-[11px] font-bold tracking-[0.18em] text-foreground/85 uppercase">
              NOBLE SINGH
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Intro Video
            </span>
          </div>

          <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-1 w-2.5 h-2.5 rounded-full border-2 border-foreground/20 bg-background" />
        </div>
      </div>

      {/* Compact Section-Like Video Player Modal */}
      {isPlayerOpen &&
        videoSrc &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Noble Singh Intro Video"
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-foreground/60 backdrop-blur-sm"
            onClick={closePlayer}
          >
            <div
              className="relative w-full max-w-2xl rounded-2xl border border-foreground/15 bg-background text-foreground shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-foreground/80">
                    Noble Singh · Intro
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closePlayer}
                  aria-label="Close video player"
                  className="w-8 h-8 rounded-full border border-foreground/15 flex items-center justify-center text-foreground/70 hover:text-foreground hover:border-primary transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Video Frame */}
              <div
                className="relative w-full aspect-video bg-foreground/95 cursor-pointer"
                onClick={togglePlayPause}
              >
                <video
                  ref={modalVideoRef}
                  src={videoSrc}
                  playsInline
                  preload="auto"
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-contain"
                />

                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-primary text-background flex items-center justify-center shadow-xl hover:scale-105 transition-transform">
                      <Play className="w-7 h-7 ml-1" />
                    </div>
                  </div>
                )}
              </div>

              {/* Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-border/60 bg-background">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-1.5 text-xs font-mono uppercase tracking-widest hover:bg-primary transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>{currentTime > 0 ? "Play" : "Start"}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={restartVideo}
                    aria-label="Restart video"
                    className="w-8 h-8 rounded-full border border-foreground/15 flex items-center justify-center text-foreground/75 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="w-8 h-8 rounded-full border border-foreground/15 flex items-center justify-center text-foreground/75 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Progress Scrubber & Time */}
                <div className="flex items-center gap-3 flex-1 min-w-[160px]">
                  <input
                    type="range"
                    min={0}
                    max={duration || 1}
                    step={0.1}
                    value={currentTime}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      if (modalVideoRef.current) {
                        modalVideoRef.current.currentTime = next;
                      }
                      setCurrentTime(next);
                    }}
                    aria-label="Seek video"
                    className="w-full accent-[#ff4829] cursor-pointer"
                  />
                  <span className="text-[11px] font-mono text-foreground/65 tabular-nums whitespace-nowrap">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
