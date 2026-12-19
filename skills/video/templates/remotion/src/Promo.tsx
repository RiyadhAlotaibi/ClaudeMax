/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadSerif } from '@remotion/google-fonts/InstrumentSerif';
import { loadFont as loadSans } from '@remotion/google-fonts/Inter';
import { loadFont as loadArabic } from '@remotion/google-fonts/IBMPlexSansArabic';
import { loadFont as loadArabicSerif } from '@remotion/google-fonts/Amiri';
import { THEMES, type Theme } from './themes';

const serif = loadSerif().fontFamily;
const sans = loadSans().fontFamily;
const arabic = loadArabic().fontFamily;
const arabicSerif = loadArabicSerif().fontFamily;

export type PromoProps = {
  format: 'wide' | 'square' | 'story';
  theme: keyof typeof THEMES | string;
  dir: 'rtl' | 'ltr';
  eyebrow: string;
  title: string[];
  accentWord: number;
  subtitle: string;
  features: string[];
  cta: string;
  url: string;
};

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const ease = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });

// Two soft blobs that drift for the whole video, like .cm-mesh on the web.
const Mesh = ({ t }: { t: Theme }) => {
  const frame = useCurrentFrame();
  const a = Math.sin(frame / 90) * 8;
  const b = Math.cos(frame / 110) * 10;
  const blob = (color: string, style: React.CSSProperties) => (
    <div style={{ position: 'absolute', width: '70%', aspectRatio: '1', borderRadius: '50%', background: color, filter: 'blur(140px)', opacity: 0.55, ...style }} />
  );
  return (
    <AbsoluteFill style={{ background: t.bg, overflow: 'hidden' }}>
      {blob(t.waves[2], { top: '-35%', right: '-20%', transform: `translate(${a}%, ${b}%) scale(${1 + Math.sin(frame / 70) * 0.08})` })}
      {blob(t.waves[0], { bottom: '-40%', left: '-25%', transform: `translate(${-b}%, ${a}%)` })}
    </AbsoluteFill>
  );
};

// A moving sine wave along the bottom edge.
const Wave = ({ t, height }: { t: Theme; height: number }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const layer = (amp: number, speed: number, offset: number, color: string, opacity: number) => {
    let d = `M 0 ${height}`;
    for (let x = 0; x <= width; x += 20) {
      const y = height * 0.45 + Math.sin(x / (width / 3.2) + frame / speed + offset) * amp;
      d += ` L ${x} ${y}`;
    }
    d += ` L ${width} ${height} Z`;
    return <path d={d} fill={color} opacity={opacity} />;
  };
  return (
    <svg width={width} height={height} style={{ position: 'absolute', bottom: 0, left: 0 }}>
      {layer(height * 0.18, 28, 0, t.waves[0], 0.9)}
      {layer(height * 0.14, 22, 2, t.waves[1], 0.45)}
      {layer(height * 0.1, 18, 4, t.waves[2], 0.35)}
    </svg>
  );
};

export const Promo = (props: PromoProps) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const t = THEMES[props.theme] ?? THEMES['royal-gold'];
  const rtl = props.dir === 'rtl';
  const unit = Math.min(width, height) / 1080;
  const display = rtl ? `${arabicSerif}, ${arabic}` : serif;
  const body = rtl ? `${arabic}, ${sans}` : `${sans}, ${arabic}`;
  const story = props.format === 'story';
  const fadeOut = 1 - ease(frame, durationInFrames - 20, durationInFrames);

  const shimmer: React.CSSProperties = {
    backgroundImage: `linear-gradient(110deg, ${t.accent} 20%, ${t.accent2} 45%, ${t.accent} 70%)`,
    backgroundSize: '250% 100%',
    backgroundPosition: `${(frame * 1.4) % 250}% 50%`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  };

  return (
    <AbsoluteFill style={{ direction: rtl ? 'rtl' : 'ltr', fontFamily: body, color: t.ink, opacity: fadeOut }}>
      <Mesh t={t} />

      {/* Scene 1: the promise, words rise one by one (by word, so Arabic letters stay joined) */}
      <Sequence durationInFrames={165}>
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 80 * unit, opacity: 1 - ease(frame, 140, 165) }}>
          <div style={{ fontSize: 26 * unit, letterSpacing: rtl ? 0 : '0.3em', textTransform: 'uppercase', color: t.accent, opacity: ease(frame, 4, 26), marginBottom: 28 * unit }}>
            {props.eyebrow}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${0.28 * 150 * unit}px`, fontFamily: display, fontSize: (story ? 150 : 170) * unit, lineHeight: 1.15 }}>
            {props.title.map((word, i) => {
              const s = spring({ frame: frame - 12 - i * 7, fps, config: { damping: 200 } });
              return (
                <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 12 * unit }}>
                  <span style={{ display: 'inline-block', transform: `translateY(${(1 - s) * 110}%)`, fontStyle: !rtl && i === props.accentWord ? 'italic' : 'normal', ...(i === props.accentWord ? shimmer : {}) }}>
                    {word}
                  </span>
                </span>
              );
            })}
          </div>
          <div style={{ marginTop: 30 * unit, fontSize: 38 * unit, color: t.muted, opacity: ease(frame, 50, 75), transform: `translateY(${(1 - ease(frame, 50, 75)) * 20}px)` }}>
            {props.subtitle}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Scene 2: features spring in as glass cards */}
      <Sequence from={150} durationInFrames={165}>
        <Features {...props} t={t} unit={unit} display={display} story={story} />
      </Sequence>

      {/* Scene 3: call to action over the moving wave */}
      <Sequence from={300}>
        <Cta {...props} t={t} unit={unit} display={display} shimmer={shimmer} />
      </Sequence>

      <Wave t={t} height={Math.round(height * 0.16)} />
    </AbsoluteFill>
  );
};

type Inner = PromoProps & { t: Theme; unit: number; display: string };

const Features = ({ features, t, unit, display, story }: Inner & { story: boolean }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const out = 1 - ease(frame, 140, 165);
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 90 * unit, opacity: out }}>
      <div style={{ display: 'flex', flexDirection: story ? 'column' : 'row', gap: 36 * unit, width: '100%', justifyContent: 'center' }}>
        {features.map((f, i) => {
          const s = spring({ frame: frame - 8 - i * 9, fps, config: { damping: 18, mass: 0.8 } });
          return (
            <div key={i} style={{
              flex: story ? undefined : 1, maxWidth: story ? undefined : 520 * unit, padding: `${48 * unit}px ${44 * unit}px`, borderRadius: 36 * unit,
              background: `${t.surface}cc`, border: `1px solid ${t.accent}40`, boxShadow: `0 30px 80px ${t.bg}`,
              transform: `translateY(${(1 - s) * 80}px) scale(${0.92 + s * 0.08})`, opacity: Math.min(1, s * 1.4),
            }}>
              <div style={{ fontFamily: display, fontSize: 64 * unit, color: t.accent, lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{ height: 1, background: `${t.accent}55`, margin: `${26 * unit}px 0`, transform: `scaleX(${ease(frame, 20 + i * 9, 50 + i * 9)})`, transformOrigin: 'right' }} />
              <div style={{ fontSize: 48 * unit, fontWeight: 600 }}>{f}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Cta = ({ cta, url, eyebrow, t, unit, display, shimmer }: Inner & { shimmer: React.CSSProperties }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  const glow = 0.35 + Math.sin(frame / 8) * 0.15;
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 44 * unit }}>
      <div style={{ fontFamily: display, fontSize: 150 * unit, opacity: ease(frame, 0, 20), transform: `scale(${0.94 + ease(frame, 0, 30) * 0.06})`, ...shimmer }}>
        {eyebrow}
      </div>
      <div style={{
        padding: `${30 * unit}px ${84 * unit}px`, borderRadius: 999, fontSize: 52 * unit, fontWeight: 700,
        background: `linear-gradient(120deg, ${t.accent}, ${t.accent2}, ${t.accent})`, color: t.bg,
        transform: `scale(${pop})`, boxShadow: `0 0 ${90 * unit}px ${t.accent}${Math.round(glow * 255).toString(16).padStart(2, '0')}`,
      }}>
        {cta}
      </div>
      <div style={{ fontSize: 32 * unit, color: t.muted, letterSpacing: '0.08em', opacity: ease(frame, 30, 55), direction: 'ltr' }}>{url}</div>
    </AbsoluteFill>
  );
};
