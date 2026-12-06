/**
 * Color tokens — light and dark bindings.
 *
 * Sources:
 *   - Light values: current `createBaseColors(AppTheme.Light)` +
 *     `createSemanticColors(_, false)` output from `src/utils/theme.ts`,
 *     preserved verbatim (no visual regression).
 *   - Dark values: extracted from canonical Figma `RZxDJea4t6jnBZrV4YBacF`,
 *     dark band `3011:*`. Where the canonical dark binding disagreed with
 *     the current dark Theme value at a key with visible consumers, the
 *     current dark value wins to avoid visual regression; the disagreement
 *     is tracked as a designer follow-up.
 *
 * `withOpacity` calls are deferred to a util (not inlined as literals) so
 * the output is byte-identical to today's runtime computation — this is
 * what guarantees no visual regression for the surfaceContainer* + border
 * + placeholder etc keys that currently derive via opacity math.
 *
 * NOTE on imports: this module imports from `../../utils/colorUtils` only,
 * which is a pure utility (no React, no Paper, no MobX). The purity
 * constraint for this module forbids React/Paper/MobX imports only.
 */
import {withOpacity, stateLayerOpacity} from '../../utils/colorUtils';

import {TokenColors} from './types';

// Light base colors (verbatim from src/utils/theme.ts:111-147).
const LIGHT_PRIMARY = '#333333';
const LIGHT_SECONDARY = '#1E4DF6';
const LIGHT_TERTIARY = '#7880FF';
const LIGHT_ERROR = '#FF653F';
const LIGHT_BACKGROUND = '#ffffff';
const LIGHT_ON_BACKGROUND = '#111111';
const LIGHT_SURFACE = '#F9FAFB';
const LIGHT_ON_SURFACE = '#333333';
const LIGHT_INVERSE_ON_SURFACE = '#fcfcfc';

export const lightColors: TokenColors = {
  // MD3 base palette (light)
  primary: LIGHT_PRIMARY,
  onPrimary: '#FFFFFF',
  primaryContainer: '#DEE0E6',
  onPrimaryContainer: '#2D2F33',
  secondary: LIGHT_SECONDARY,
  onSecondary: '#FFFFFF',
  secondaryContainer: '#E0E0E0',
  onSecondaryContainer: '#424242',
  tertiary: LIGHT_TERTIARY,
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#F1F3FF',
  onTertiaryContainer: '#013332',
  error: LIGHT_ERROR,
  onError: '#FFFFFF',
  errorContainer: '#E6ACA9',
  onErrorContainer: '#330B09',
  background: LIGHT_BACKGROUND,
  onBackground: LIGHT_ON_BACKGROUND,
  surface: LIGHT_SURFACE,
  onSurface: LIGHT_ON_SURFACE,
  surfaceVariant: '#e4e4e6',
  onSurfaceVariant: '#646466',
  outline: withOpacity(LIGHT_PRIMARY, 0.05),
  outlineVariant: '#a1a1a1',
  mutedLight: '#e5e3e1',
  // Figma `Color/Secondary/Default` — the secondary surface used by
  // small DS buttons (back chevron, audio glyph) over the muted canvas.
  secondaryDefault: '#f3f2f2',
  // MD3 extras
  surfaceDisabled: withOpacity('#fcfcfc', 0.12),
  onSurfaceDisabled: withOpacity('#333333', 0.38),
  inverseSurface: '#858585',
  inverseOnSurface: LIGHT_INVERSE_ON_SURFACE,
  inversePrimary: '#DEE0E6',
  inverseSecondary: '#95ABE6',
  shadow: '#000000',
  scrim: 'rgba(0, 0, 0, 0.25)',
  backdrop: 'rgba(51, 51, 51, 0.6)',

  // Semantic surface variants (light derives via primary-tint math)
  surfaceContainerHighest: withOpacity(LIGHT_PRIMARY, 0.05),
  surfaceContainerHigh: withOpacity(LIGHT_PRIMARY, 0.03),
  surfaceContainer: withOpacity(LIGHT_PRIMARY, 0.02),
  surfaceContainerLow: withOpacity(LIGHT_PRIMARY, 0.01),
  surfaceContainerLowest: LIGHT_SURFACE,
  surfaceDim: withOpacity(LIGHT_PRIMARY, 0.06),
  surfaceBright: LIGHT_SURFACE,

  // Text
  text: LIGHT_ON_BACKGROUND,
  textSecondary: withOpacity(LIGHT_ON_SURFACE, 0.5),
  inverseText: LIGHT_INVERSE_ON_SURFACE,
  inverseTextSecondary: withOpacity(LIGHT_INVERSE_ON_SURFACE, 0.5),

  // Border / placeholder
  border: withOpacity(LIGHT_ON_SURFACE, 0.05),
  placeholder: withOpacity(LIGHT_ON_SURFACE, 0.3),

  // Interactive state opacities
  stateLayerOpacity: 0.12,
  hoverStateOpacity: stateLayerOpacity.hover,
  pressedStateOpacity: stateLayerOpacity.pressed,
  draggedStateOpacity: stateLayerOpacity.dragged,
  focusStateOpacity: stateLayerOpacity.focus,

  // Menu
  menuBackground: LIGHT_SURFACE,
  menuBackgroundDimmed: withOpacity(LIGHT_SURFACE, 0.9),
  menuBackgroundActive: withOpacity(LIGHT_PRIMARY, 0.08),
  menuSeparator: withOpacity(LIGHT_PRIMARY, 0.5),
  menuGroupSeparator: withOpacity('#000000', 0.08),
  menuText: LIGHT_ON_SURFACE,
  menuDangerText: LIGHT_ERROR,

  // Messages
  authorBubbleBackground: '#f2f2f2',
  receivedMessageDocumentIcon: LIGHT_PRIMARY,
  sentMessageDocumentIcon: LIGHT_ON_SURFACE,
  userAvatarImageBackground: 'transparent',
  userAvatarNameColors: [
    LIGHT_PRIMARY,
    LIGHT_SECONDARY,
    LIGHT_TERTIARY,
    LIGHT_ERROR,
  ],
  searchBarBackground: 'rgba(118, 118, 128, 0.12)',

  // Thinking bubble
  thinkingBubbleBackground: '#f0f5fa',
  thinkingBubbleText: '#0a5999',
  thinkingBubbleBorder: 'rgba(10, 89, 153, 0.4)',
  thinkingBubbleShadow: '#0a5999',
  thinkingBubbleChevronBackground: 'rgba(10, 89, 153, 0.1)',
  thinkingBubbleChevronBorder: 'rgba(10, 89, 153, 0.2)',

  // Status bar
  bgStatusActive: '#22c55e',
  bgStatusIdle: '#d1d5db',
  statusLoaded: '#1e9e4f',

  // Buttons
  btnPrimaryBg: '#eff6ff',
  btnPrimaryBorder: '#bfdbff',
  btnPrimaryText: '#1447e6',
  btnReadyBg: '#ecfdf5',
  btnReadyBorder: '#bbf7d0',
  btnReadyText: '#047857',
  btnDownloadBg: '#ecfdf5',
  btnDownloadBorder: '#bbf7d0',
  btnDownloadText: '#047857',

  // Icons
  iconModelTypeText: '#3b82f6',
  iconModelTypeVision: '#9810fa',
  iconModelTypeAudio: '#f97316',

  // Accent — peach pill background (canonical Figma `Color/Accent/Peach`).
  accent: {
    peach: '#FCE7CF',
    // Progress-bar fill (canonical Figma `Color/Green/Strong`).
    greenStrong: '#7c8e8a',
  },
};

// Dark base values from canonical Figma. Where the canonical dark binding
// differs visibly from the current dark Theme value, the current value
// wins to avoid visual regression (tracked as a designer follow-up).
const DARK_PRIMARY = '#00F0FF';
const DARK_SECONDARY = '#38BDF8';
const DARK_TERTIARY = '#00D4E5';
const DARK_ERROR = '#FF4D6D';
const DARK_BACKGROUND = '#05080D';
const DARK_ON_BACKGROUND = '#E6F7FF';
const DARK_SURFACE = '#0B121C';
const DARK_ON_SURFACE = '#CFE9F5';
const DARK_INVERSE_ON_SURFACE = '#05080D';

export const darkColors: TokenColors = {
  // MD3 base palette (dark) — Appsh Cyan & Black HUD
  primary: DARK_PRIMARY,
  onPrimary: '#00262B',
  primaryContainer: '#004D56',
  onPrimaryContainer: '#B8FAFF',
  secondary: DARK_SECONDARY,
  onSecondary: '#041E30',
  secondaryContainer: '#0F2537',
  onSecondaryContainer: '#BAE6FD',
  tertiary: DARK_TERTIARY,
  onTertiary: '#00363A',
  tertiaryContainer: '#004F55',
  onTertiaryContainer: '#9EE6E5',
  error: DARK_ERROR,
  onError: '#4C0519',
  errorContainer: '#660A22',
  onErrorContainer: '#FECDD3',
  background: DARK_BACKGROUND,
  onBackground: DARK_ON_BACKGROUND,
  surface: DARK_SURFACE,
  onSurface: DARK_ON_SURFACE,
  surfaceVariant: '#132233',
  onSurfaceVariant: '#94B8CC',
  outline: '#16384D',
  outlineVariant: '#22536E',
  mutedLight: '#132233',
  secondaryDefault: '#0F1B29',

  // MD3 extras
  surfaceDisabled: withOpacity('#132233', 0.24),
  onSurfaceDisabled: withOpacity('#CFE9F5', 0.38),
  inverseSurface: '#CFE9F5',
  inverseOnSurface: DARK_INVERSE_ON_SURFACE,
  inversePrimary: '#006874',
  inverseSecondary: LIGHT_SECONDARY,
  shadow: '#00F0FF',
  scrim: 'rgba(0, 0, 0, 0.45)',
  backdrop: 'rgba(5, 8, 13, 0.85)',

  // Semantic surface variants
  surfaceContainerHighest: '#132233',
  surfaceContainerHigh: '#0F1B29',
  surfaceContainer: '#0B1420',
  surfaceContainerLow: '#080E17',
  surfaceContainerLowest: '#05080D',
  surfaceDim: '#05080D',
  surfaceBright: '#16293D',

  // Text
  text: DARK_ON_BACKGROUND,
  textSecondary: withOpacity(DARK_ON_SURFACE, 0.6),
  inverseText: DARK_INVERSE_ON_SURFACE,
  inverseTextSecondary: withOpacity(DARK_INVERSE_ON_SURFACE, 0.6),

  // Border / placeholder
  border: 'rgba(0, 240, 255, 0.16)',
  placeholder: withOpacity(DARK_ON_SURFACE, 0.38),

  // Interactive state opacities
  stateLayerOpacity: 0.12,
  hoverStateOpacity: stateLayerOpacity.hover,
  pressedStateOpacity: stateLayerOpacity.pressed,
  draggedStateOpacity: stateLayerOpacity.dragged,
  focusStateOpacity: stateLayerOpacity.focus,

  // Menu
  menuBackground: '#0B1420',
  menuBackgroundDimmed: withOpacity('#0B1420', 0.94),
  menuBackgroundActive: 'rgba(0, 240, 255, 0.12)',
  menuSeparator: 'rgba(0, 240, 255, 0.25)',
  menuGroupSeparator: 'rgba(0, 240, 255, 0.12)',
  menuText: DARK_ON_SURFACE,
  menuDangerText: DARK_ERROR,

  // Messages
  authorBubbleBackground: '#0E2436',
  receivedMessageDocumentIcon: DARK_PRIMARY,
  sentMessageDocumentIcon: DARK_ON_SURFACE,
  userAvatarImageBackground: 'transparent',
  userAvatarNameColors: [
    DARK_PRIMARY,
    DARK_SECONDARY,
    DARK_TERTIARY,
    DARK_ERROR,
  ],
  searchBarBackground: 'rgba(11, 20, 32, 0.95)',

  // Thinking bubble
  thinkingBubbleBackground: '#071E2E',
  thinkingBubbleText: '#4DF4FF',
  thinkingBubbleBorder: 'rgba(0, 240, 255, 0.5)',
  thinkingBubbleShadow: '#00F0FF',
  thinkingBubbleChevronBackground: 'rgba(0, 240, 255, 0.15)',
  thinkingBubbleChevronBorder: 'rgba(0, 240, 255, 0.3)',

  // Status bar
  bgStatusActive: '#00F0FF',
  bgStatusIdle: '#1E3A4C',
  statusLoaded: '#00E5CC',

  // Buttons
  btnPrimaryBg: '#072230',
  btnPrimaryBorder: '#00A3B5',
  btnPrimaryText: '#00F0FF',
  btnReadyBg: '#062629',
  btnReadyBorder: '#00B8A9',
  btnReadyText: '#5EEAD4',
  btnDownloadBg: '#07202E',
  btnDownloadBorder: '#008C9E',
  btnDownloadText: '#38F2FF',

  // Icons
  iconModelTypeText: '#00F0FF',
  iconModelTypeVision: '#38BDF8',
  iconModelTypeAudio: '#2DD4BF',

  // Accent
  accent: {
    peach: '#0B2D3D',
    greenStrong: '#00C2D1',
  },
};
