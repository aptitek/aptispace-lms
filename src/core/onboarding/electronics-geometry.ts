interface SpiralOptions {
  readonly turns: number;
  readonly baseX: number;
  readonly baseY: number;
  readonly baseW: number;
  readonly baseH: number;
  readonly spacing: number;
  readonly baseRadius: number;
}

interface ChipPadRect {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface ElectronicsGeometry {
  readonly viewWidth: number;
  readonly viewHeight: number;
  readonly mirrored: boolean;
  readonly outerCoilPath: string;
  readonly innerCoilPath: string;
  readonly connectorPaths: readonly [string, string];
  readonly chipCenterX: number;
  readonly chipCenterY: number;
  readonly chipWidth: number;
  readonly chipHeight: number;
  readonly contactPads: readonly ChipPadRect[];
  readonly wireBondPaths: readonly string[];
}

const ISO_ELECTRONICS_CONSTANTS = {
  viewWidth: 856,
  viewHeight: 540,
  chipCenterX: 162.5,
  chipCenterY: 244.9,
  chipWidth: 126,
  chipHeight: 104,
  outerCoilX: 24,
  outerCoilY: 24,
  outerCoilW: 808,
  outerCoilH: 492,
  outerCoilSpacing: 7,
  outerCoilRadius: 26,
  outerTurns: 4,
  innerCoilW: 177,
  innerCoilH: 162,
  innerCoilSpacing: 5.5,
  innerCoilRadius: 16,
  innerTurns: 4,
} as const;

export function generateSpiralPath(opts: SpiralOptions): string {
  const commands: string[] = [];
  const startX = opts.baseX + opts.baseRadius;
  commands.push(`M ${startX.toFixed(2)} ${opts.baseY.toFixed(2)}`);

  for (let i = 0; i < opts.turns; i += 1) {
    const x = opts.baseX + i * opts.spacing;
    const y = opts.baseY + i * opts.spacing;
    const w = opts.baseW - 2 * i * opts.spacing;
    const h = opts.baseH - 2 * i * opts.spacing;
    const r = Math.max(6, opts.baseRadius - i * opts.spacing);
    const nextY = y + opts.spacing;
    const nextR = Math.max(6, opts.baseRadius - (i + 1) * opts.spacing);

    commands.push(`H ${(x + w - r).toFixed(2)}`);
    commands.push(
      `A ${r} ${r} 0 0 1 ${(x + w).toFixed(2)} ${(y + r).toFixed(2)}`,
    );
    commands.push(`V ${(y + h - r).toFixed(2)}`);
    commands.push(
      `A ${r} ${r} 0 0 1 ${(x + w - r).toFixed(2)} ${(y + h).toFixed(2)}`,
    );
    commands.push(`H ${(x + r).toFixed(2)}`);
    commands.push(
      `A ${r} ${r} 0 0 1 ${x.toFixed(2)} ${(y + h - r).toFixed(2)}`,
    );
    commands.push(`V ${(y + r).toFixed(2)}`);
    commands.push(`A ${r} ${r} 0 0 1 ${(x + r).toFixed(2)} ${y.toFixed(2)}`);

    if (i < opts.turns - 1) {
      commands.push(
        `C ${(x + r * 1.5).toFixed(2)} ${y.toFixed(2)}, ${(x + r * 1.5).toFixed(2)} ${nextY.toFixed(2)}, ${(x + opts.spacing + nextR).toFixed(2)} ${nextY.toFixed(2)}`,
      );
    }
  }

  return commands.join(" ");
}

function buildContactPads(
  cx: number,
  cy: number,
  width: number,
  height: number,
): readonly ChipPadRect[] {
  const x = cx - width / 2;
  const y = cy - height / 2;
  const colW = width / 2;
  const rowH = height / 4;
  const padW = colW - 3;
  const padH = rowH - 3;

  return [
    { id: "C1", x: x + 1.5, y: y + 1.5, width: padW, height: padH },
    { id: "C2", x: x + 1.5, y: y + rowH + 1.5, width: padW, height: padH },
    { id: "C3", x: x + 1.5, y: y + rowH * 2 + 1.5, width: padW, height: padH },
    { id: "C4", x: x + 1.5, y: y + rowH * 3 + 1.5, width: padW, height: padH },
    { id: "C5", x: x + colW + 1.5, y: y + 1.5, width: padW, height: padH },
    {
      id: "C6",
      x: x + colW + 1.5,
      y: y + rowH + 1.5,
      width: padW,
      height: padH,
    },
    {
      id: "C7",
      x: x + colW + 1.5,
      y: y + rowH * 2 + 1.5,
      width: padW,
      height: padH,
    },
    {
      id: "C8",
      x: x + colW + 1.5,
      y: y + rowH * 3 + 1.5,
      width: padW,
      height: padH,
    },
  ];
}

function buildWireBonds(
  cx: number,
  cy: number,
  width: number,
  height: number,
): readonly string[] {
  const x = cx - width / 2;
  const y = cy - height / 2;
  return [
    `M ${cx - 10} ${cy - 12} L ${x + 12} ${y + 16}`,
    `M ${cx - 10} ${cy} L ${x + 10} ${cy}`,
    `M ${cx - 10} ${cy + 12} L ${x + 12} ${y + height - 16}`,
    `M ${cx + 10} ${cy - 12} L ${x + width - 12} ${y + 16}`,
    `M ${cx + 10} ${cy} L ${x + width - 10} ${cy}`,
    `M ${cx + 10} ${cy + 12} L ${x + width - 12} ${y + height - 16}`,
  ];
}

export function buildElectronicsGeometry(
  side: "front" | "back",
): ElectronicsGeometry {
  const c = ISO_ELECTRONICS_CONSTANTS;
  const outerCoilPath = generateSpiralPath({
    turns: c.outerTurns,
    baseX: c.outerCoilX,
    baseY: c.outerCoilY,
    baseW: c.outerCoilW,
    baseH: c.outerCoilH,
    spacing: c.outerCoilSpacing,
    baseRadius: c.outerCoilRadius,
  });
  const innerCoilPath = generateSpiralPath({
    turns: c.innerTurns,
    baseX: c.chipCenterX - c.innerCoilW / 2,
    baseY: c.chipCenterY - c.innerCoilH / 2,
    baseW: c.innerCoilW,
    baseH: c.innerCoilH,
    spacing: c.innerCoilSpacing,
    baseRadius: c.innerCoilRadius,
  });

  return {
    viewWidth: c.viewWidth,
    viewHeight: c.viewHeight,
    mirrored: side === "back",
    outerCoilPath,
    innerCoilPath,
    connectorPaths: [
      "M 51 45 V 148 A 16 16 0 0 0 67 164 H 86",
      "M 51 495 V 342 A 16 16 0 0 1 67 326 H 86",
    ],
    chipCenterX: c.chipCenterX,
    chipCenterY: c.chipCenterY,
    chipWidth: c.chipWidth,
    chipHeight: c.chipHeight,
    contactPads: buildContactPads(
      c.chipCenterX,
      c.chipCenterY,
      c.chipWidth,
      c.chipHeight,
    ),
    wireBondPaths: buildWireBonds(
      c.chipCenterX,
      c.chipCenterY,
      c.chipWidth,
      c.chipHeight,
    ),
  };
}
