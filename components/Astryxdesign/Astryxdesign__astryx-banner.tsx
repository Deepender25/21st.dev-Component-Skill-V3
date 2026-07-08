'use client';

// Astryx Banner — Meta's Astryx design system (https://astryx.atmeta.com).
// Re-exported from the official @astryxdesign/core package with the required
// stylesheet cascade: reset → component styles → neutral theme tokens.
// Docs: https://astryx.atmeta.com/components/Banner

import '@/components/ui/astryx-banner-utils/astryx-layers.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

import {Banner} from '@astryxdesign/core/Banner';

export {Banner} from '@astryxdesign/core/Banner';
export type {BannerProps, BannerStatus} from '@astryxdesign/core/Banner';

export default Banner;
