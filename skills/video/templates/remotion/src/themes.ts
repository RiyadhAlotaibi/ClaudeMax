/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// The ClaudeMax palettes, same values as skills/design-system/assets/palettes.json.
export type Theme = {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  accent2: string;
  waves: [string, string, string];
};

export const THEMES: Record<string, Theme> = {
  'royal-gold': { bg: '#0c0a07', surface: '#15110b', ink: '#f6ecd2', muted: '#a89770', accent: '#d4af37', accent2: '#fff1b8', waves: ['#3a2c10', '#d4af37', '#f2d27a'] },
  night: { bg: '#0f1311', surface: '#151b18', ink: '#eef5ea', muted: '#8fa79a', accent: '#c8f58a', accent2: '#22c9a0', waves: ['#1e4030', '#22c9a0', '#c8f58a'] },
  grape: { bg: '#140a14', surface: '#1d0f1d', ink: '#f6e9f4', muted: '#a98aa4', accent: '#e59ad6', accent2: '#b04ca0', waves: ['#4a1840', '#b04ca0', '#e59ad6'] },
  noir: { bg: '#050505', surface: '#0e0e0e', ink: '#f5f5f4', muted: '#8f8f8a', accent: '#ffffff', accent2: '#a47e4f', waves: ['#151515', '#262626', '#a47e4f'] },
  'soft-dark': { bg: '#1e2126', surface: '#262a30', ink: '#eef0f3', muted: '#9aa2ad', accent: '#9cc8ff', accent2: '#c8f58a', waves: ['#2f343b', '#3d4450', '#9cc8ff'] },
  shop: { bg: '#ffffff', surface: '#f7f7f5', ink: '#141414', muted: '#6b6b6b', accent: '#a47e4f', accent2: '#d6b88f', waves: ['#efe4d4', '#f7f1e8', '#e6d5bd'] },
  gold: { bg: '#fffdf7', surface: '#fbf5e6', ink: '#1e1a12', muted: '#7a6e55', accent: '#c9a227', accent2: '#f6e27a', waves: ['#f3dc8f', '#fbefc6', '#d4af37'] },
  rose: { bg: '#fffafb', surface: '#fdf0f3', ink: '#2a1418', muted: '#8a6870', accent: '#d6587a', accent2: '#f7b9ca', waves: ['#f9cfdb', '#fde6ec', '#e86f92'] },
  emerald: { bg: '#f8fcfa', surface: '#ecf7f2', ink: '#0b2219', muted: '#557466', accent: '#0f7a55', accent2: '#34c48b', waves: ['#bfe8d4', '#e2f5ec', '#34c48b'] },
  mint: { bg: '#fbfffd', surface: '#effbf6', ink: '#10241c', muted: '#5e7f71', accent: '#2bb38a', accent2: '#98e9c9', waves: ['#c6f2df', '#e9fcf4', '#3fd0a1'] },
};
