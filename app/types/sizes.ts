/**
 * Universal Component Sizing System
 *
 * Single source of truth for standard UI atomic sizing across the design system.
 * Provides both runtime const arrays (for Storybook argTypes, validation, iterations)
 * and compile-time TypeScript union types.
 */

/**
 * All supported component sizes from extra-extra-small to 2x-large.
 */
export const ALL_COMPONENT_SIZES = [
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
] as const;
export type ComponentSize = (typeof ALL_COMPONENT_SIZES)[number];

/**
 * Standard 4-tier sizing system used by badges, labels, tags, and compact inputs.
 */
export const STANDARD_SIZES = ["xs", "sm", "md", "lg"] as const;
export type StandardSize = (typeof STANDARD_SIZES)[number];

/**
 * Compact 3-tier sizing system used by standard inputs, switches, and toggles.
 */
export const COMPACT_SIZES = ["sm", "md", "lg"] as const;
export type CompactSize = (typeof COMPACT_SIZES)[number];

/**
 * Extended sizing system used by buttons, avatars, and cards.
 */
export const EXTENDED_SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
export type ExtendedSize = (typeof EXTENDED_SIZES)[number];
