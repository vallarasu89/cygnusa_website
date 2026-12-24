import React, { useEffect, useState } from 'react';

export type RobotMood =
  | 'idle'
  | 'blink'
  | 'wave'
  | 'thinking'
  | 'happy'
  | 'typing'
  | 'success'
  | 'sad'
  | 'sleep';

interface CaRobotIconProps {
  mood?: RobotMood;
  className?: string;
  isHovered?: boolean;
  isGreeting?: boolean;
  animateBlink?: boolean;
}

type FrameKey =
  | 'idle'
  | 'idle-anim'
  | 'wave'
  | 'wave-anim'
  | 'thinking'
  | 'thinking-anim'
  | 'happy'
  | 'happy-anim'
  | 'typing-1'
  | 'typing-2'
  | 'typing-3'
  | 'success'
  | 'success-anim'
  | 'sad'
  | 'sad-anim'
  | 'sleep'
  | 'sleep-anim';

const FRAME_PATHS: Record<FrameKey, string> = {
  idle: '/images/ca-robot/primary.webp',
  'idle-anim': '/images/ca-robot/primary-blink.webp?v=2',
  wave: '/images/ca-robot/wave.webp',
  'wave-anim': '/images/ca-robot/wave-anim.webp',
  thinking: '/images/ca-robot/thinking.webp?v=2',
  'thinking-anim': '/images/ca-robot/thinking-anim.webp?v=2',
  happy: '/images/ca-robot/happy.webp',
  'happy-anim': '/images/ca-robot/happy-anim.webp',
  'typing-1': '/images/ca-robot/typing-1.webp',
  'typing-2': '/images/ca-robot/typing-2.webp',
  'typing-3': '/images/ca-robot/typing-3.webp',
  success: '/images/ca-robot/success.webp?v=2',
  'success-anim': '/images/ca-robot/success-anim.webp?v=2',
  sad: '/images/ca-robot/sad.webp',
  'sad-anim': '/images/ca-robot/sad-anim.webp',
  sleep: '/images/ca-robot/sleep.webp?v=2',
  'sleep-anim': '/images/ca-robot/sleep-anim.webp?v=2',
};

const ALL_FRAMES = Object.keys(FRAME_PATHS) as FrameKey[];

export const CaRobotIcon: React.FC<CaRobotIconProps> = ({
  mood = 'idle',
  className = '',
  isHovered = false,
  isGreeting = false,
  animateBlink = true,
}) => {
  const [pulseActive, setPulseActive] = useState(false);
  const [typingStep, setTypingStep] = useState<0 | 1 | 2>(0);

  // Preload all expression & animation frames once
  useEffect(() => {
    if (typeof Image === 'undefined') return;
    ALL_FRAMES.forEach((key) => {
      const img = new Image();
      img.src = FRAME_PATHS[key];
    });
  }, []);

  const activeMood: RobotMood = isHovered || isGreeting ? 'wave' : mood === 'blink' ? 'idle' : mood;

  // Frame loop tailored to each expression
  useEffect(() => {
    setPulseActive(false);

    if (!animateBlink) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    if (activeMood === 'typing') {
      const id = window.setInterval(() => {
        setTypingStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
      }, 280);
      return () => window.clearInterval(id);
    }

    if (activeMood === 'thinking') {
      let openTimer: number | undefined;
      let closeTimer: number | undefined;

      const scheduleThinkingBlink = (initialDelay: number) => {
        openTimer = window.setTimeout(() => {
          setPulseActive(true);
          closeTimer = window.setTimeout(() => {
            setPulseActive(false);
            scheduleThinkingBlink(1450);
          }, 260);
        }, initialDelay);
      };

      scheduleThinkingBlink(450);

      return () => {
        if (openTimer !== undefined) window.clearTimeout(openTimer);
        if (closeTimer !== undefined) window.clearTimeout(closeTimer);
      };
    }

    if (activeMood === 'sleep') {
      const id = window.setInterval(() => {
        setPulseActive((prev) => !prev);
      }, 750);
      return () => window.clearInterval(id);
    }

    // Natural eye blink / pulse interval for idle, wave, thinking, happy, success, sad
    let timer: number | undefined;
    let resetTimer: number | undefined;

    const scheduleNext = () => {
      const baseDelay = activeMood === 'idle' ? 3200 + Math.random() * 2600 : 1800 + Math.random() * 1400;
      const pulseDuration = activeMood === 'idle' ? 160 : 220;
      timer = window.setTimeout(() => {
        setPulseActive(true);
        resetTimer = window.setTimeout(() => {
          setPulseActive(false);
          scheduleNext();
        }, pulseDuration);
      }, baseDelay);
    };

    scheduleNext();

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      if (resetTimer !== undefined) window.clearTimeout(resetTimer);
    };
  }, [animateBlink, activeMood]);

  const activeFrame: FrameKey = (() => {
    if (activeMood === 'typing') {
      return (`typing-${typingStep + 1}`) as FrameKey;
    }
    if (pulseActive) {
      return (`${activeMood}-anim`) as FrameKey;
    }
    return activeMood as FrameKey;
  })();

  return (
    <span
      className={`cg-robot-wrap cg-robot-wrap--${activeMood} ${isHovered ? 'cg-robot-wrap--hover' : ''} ${isGreeting ? 'cg-robot-wrap--greet' : ''} ${className}`}
      aria-hidden="true"
    >
      {ALL_FRAMES.map((key) => {
        const isVisible = key === activeFrame;
        const isFastLayer = key.endsWith('-anim') || key.startsWith('typing-');
        return (
          <img
            key={key}
            src={FRAME_PATHS[key]}
            alt=""
            draggable={false}
            className={`cg-robot-img cg-robot-img--layer ${
              isFastLayer ? 'cg-robot-img--blink-layer' : ''
            } ${isVisible ? 'cg-robot-img--visible' : ''}`}
          />
        );
      })}
    </span>
  );
};
