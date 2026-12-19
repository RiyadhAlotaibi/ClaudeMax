/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

import { Composition } from 'remotion';
import { Promo, type PromoProps } from './Promo';

const SIZES = {
  wide: { width: 1920, height: 1080 },
  square: { width: 1080, height: 1080 },
  story: { width: 1080, height: 1920 },
} as const;

export const defaultProps: PromoProps = {
  format: 'wide',
  theme: 'royal-gold',
  dir: 'rtl',
  eyebrow: 'ClaudeMax',
  title: ['فخامة', 'تليق', 'بك'],
  accentWord: 1,
  subtitle: 'مجموعة جديدة صممت لتبقى',
  features: ['تصميم فاخر', 'شحن سريع', 'جودة مضمونة'],
  cta: 'اطلب الآن',
  url: 'riyadhalotaibi.github.io',
};

export const RemotionRoot = () => (
  <Composition
    id="Promo"
    component={Promo}
    durationInFrames={450}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={defaultProps}
    calculateMetadata={({ props }) => ({ ...SIZES[props.format], props })}
  />
);
