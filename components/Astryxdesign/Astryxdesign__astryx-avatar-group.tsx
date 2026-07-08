'use client';

// Astryx Avatar Group — Meta's Astryx design system (https://astryx.atmeta.com).
// Re-exported from the official @astryxdesign/core package with the required
// stylesheet cascade: reset → component styles → neutral theme tokens.
// Docs: https://astryx.atmeta.com/components/AvatarGroup

import '@/components/ui/astryx-avatar-group-utils/astryx-layers.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

import {AvatarGroup} from '@astryxdesign/core/AvatarGroup';

export {
  AvatarGroup,
  AvatarGroupOverflow,
  useAvatarGroup,
} from '@astryxdesign/core/AvatarGroup';
export type {
  AvatarGroupProps,
  AvatarGroupOverflowProps,
  AvatarGroupContextValue,
} from '@astryxdesign/core/AvatarGroup';

export default AvatarGroup;
