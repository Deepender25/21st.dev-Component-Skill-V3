'use client';

// Astryx Avatar Status Dot — Meta's Astryx design system (https://astryx.atmeta.com).
// Re-exported from the official @astryxdesign/core package with the required
// stylesheet cascade: reset → component styles → neutral theme tokens.
// Docs: https://astryx.atmeta.com/components/AvatarStatusDot

import '@/components/ui/astryx-avatar-status-dot-utils/astryx-layers.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

import {AvatarStatusDot} from '@astryxdesign/core/Avatar';

export {Avatar, AvatarStatusDot} from '@astryxdesign/core/Avatar';
export type {
  AvatarStatusDotProps,
  AvatarStatusDotVariant,
} from '@astryxdesign/core/Avatar';

export default AvatarStatusDot;
