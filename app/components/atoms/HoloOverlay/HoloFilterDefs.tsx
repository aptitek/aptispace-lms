import React from "react";

export interface HoloFilterDefsProps {
  /**
   * Test identifier.
   */
  "data-testid"?: string;
}

export const HoloFilterDefs: React.FC<HoloFilterDefsProps> = ({
  "data-testid": dataTestId = "holo-filter-defs",
}) => {
  return (
    <svg
      data-testid={dataTestId}
      aria-hidden="true"
      className="sr-only absolute w-0 h-0 pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Hologram 3D Tactile Lighting & Emboss Filter */}
        <filter id="hologram-lighting" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
          <feSpecularLighting
            in="blur"
            surfaceScale="3"
            specularConstant="1.2"
            specularExponent="20"
            lightingColor="#ffffff"
            result="specular"
          >
            <feDistantLight azimuth="225" elevation="45" />
          </feSpecularLighting>
          <feComposite in="specular" in2="SourceAlpha" operator="in" result="specular-clipped" />
          <feComposite in="SourceGraphic" in2="specular-clipped" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
        </filter>

        {/* Holographic Embossed Sticker / Metallic Typography Filter */}
        <filter id="hologram-sticker" x="-10%" y="-10%" width="120%" height="120%">
          <feMorphology operator="dilate" radius="1" in="SourceAlpha" result="dilated" />
          <feGaussianBlur in="dilated" stdDeviation="1.5" result="blurred" />
          <feDiffuseLighting in="blurred" surfaceScale="2" diffuseConstant="1" lightingColor="#ffffff" result="light">
            <feDistantLight azimuth="135" elevation="60" />
          </feDiffuseLighting>
          <feBlend in="SourceGraphic" in2="light" mode="hard-light" />
        </filter>
      </defs>
    </svg>
  );
};
