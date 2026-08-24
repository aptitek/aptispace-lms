import React, { type ReactNode } from "react";
import { HoloFilterDefs } from "./HoloFilterDefs";

export interface HoloEmbossFrameProps {
  /**
   * Children content nested inside the embossed container.
   */
  children?: ReactNode;
  /**
   * Copyright attribution string along the bottom edge (e.g. "TechTrades © 2025").
   */
  copyrightText?: string;
  /**
   * Top-right headline (e.g. author or student name).
   */
  authorName?: string;
  /**
   * Subtitle under author name (e.g. "Staff Design Engineer").
   */
  authorRole?: string;
  /**
   * Optional custom SVG signature slot.
   */
  signatureSlot?: ReactNode;
  /**
   * Optional custom emblem/badge slot at the bottom-left.
   */
  badgeSlot?: ReactNode;
  /**
   * Additional custom CSS classes.
   */
  className?: string;
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

export const HoloEmbossFrame: React.FC<HoloEmbossFrameProps> = ({
  children,
  copyrightText,
  authorName,
  authorRole,
  signatureSlot,
  badgeSlot,
  className = "",
  "data-testid": dataTestId = "holo-emboss-frame",
}) => {
  return (
    <div
      data-testid={dataTestId}
      className={`absolute inset-0 z-2 rounded-[inherit] overflow-hidden [filter:url(#hologram-lighting)] [clip-path:inset(0_0_0_0_round_inherit)] ${className}`.trim()}
    >
      <HoloFilterDefs />

      {/* Tactile Embossed Border */}
      <div
        data-testid={`${dataTestId}-border`}
        className="absolute inset-[-1px] rounded-[inherit] border-[4px] border-neutral-700/60 pointer-events-none z-90"
      />

      {/* Main Embossed Children Content */}
      <div className="relative w-full h-full rounded-[inherit] z-10">
        {children}
      </div>

      {/* Author Name and Role with Holographic Sticker Glow */}
      {(authorName || authorRole) && (
        <div
          data-testid={`${dataTestId}-author`}
          className="absolute top-[8cqi] right-[8cqi] text-right font-black tracking-tighter leading-none z-100 select-none text-white [filter:url(#hologram-sticker)]"
        >
          {authorName && <span className="block text-[10cqi]">{authorName}</span>}
          {authorRole && <span className="block text-[5cqi] text-neutral-300">{authorRole}</span>}
        </div>
      )}

      {/* Metallic Signature Slot */}
      {signatureSlot && (
        <div
          data-testid={`${dataTestId}-signature`}
          className="absolute bottom-[calc(8cqi*1.1)] right-[calc(8cqi*0.6)] w-[38cqi] z-100 rotate-[20deg] text-amber-200/80 pointer-events-none"
        >
          {signatureSlot}
        </div>
      )}

      {/* Custom Bottom-Left Emblem/Sticker Slot */}
      {badgeSlot && (
        <div
          data-testid={`${dataTestId}-badge`}
          className="absolute bottom-[calc(8cqi*0.75)] left-[calc(8cqi*0.65)] w-[calc(8cqi*2.75)] z-100 pointer-events-none"
        >
          {badgeSlot}
        </div>
      )}

      {/* Bottom Copyright Text */}
      {copyrightText && (
        <div
          data-testid={`${dataTestId}-copyright`}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[calc(8cqi*0.5)] flex items-center justify-center text-white/80 text-[1.5cqi] font-mono tracking-widest uppercase z-100 pointer-events-none"
        >
          {copyrightText}
        </div>
      )}
    </div>
  );
};
