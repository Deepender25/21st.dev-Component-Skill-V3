'use client';

// Astryx Avatar — Meta's Astryx design system (https://astryx.atmeta.com).
// Re-exported from the official @astryxdesign/core package with the required
// stylesheet cascade: reset → component styles → neutral theme tokens.
// Docs: https://astryx.atmeta.com/components/Avatar

import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

import {Avatar} from '@astryxdesign/core/Avatar';

export {Avatar, AvatarStatusDot} from '@astryxdesign/core/Avatar';
export type {
  AvatarProps,
  AvatarSize,
  AvatarStatusDotProps,
  AvatarStatusDotVariant,
} from '@astryxdesign/core/Avatar';
export {AvatarGroup, AvatarGroupOverflow} from '@astryxdesign/core/AvatarGroup';

export default Avatar;
