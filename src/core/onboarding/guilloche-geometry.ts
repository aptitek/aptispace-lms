export interface RosettePoint {
  readonly x: number;
  readonly y: number;
}

type RosettePaletteSlot = "primary" | "secondary" | "accent";
type GuillocheDensity = "low" | "medium" | "high";

export interface ProceduralRosette {
  readonly id: string;
  readonly cx: number;
  readonly cy: number;
  readonly r1: number;
  readonly strokeWidth: number;
  readonly opacity: number;
  readonly paletteSlot: RosettePaletteSlot;
  readonly points: readonly RosettePoint[];
}

export interface GuillocheGeometry {
  readonly viewWidth: number;
  readonly viewHeight: number;
  readonly topWaves: readonly (readonly RosettePoint[])[];
  readonly bottomWaves: readonly (readonly RosettePoint[])[];
  readonly rosettes: readonly ProceduralRosette[];
}

const GUILLOCHE_VIEWBOX = {
  width: 856,
  height: 540,
} as const;

const DENSITY_SPECS: Readonly<
  Record<
    GuillocheDensity,
    { readonly count: number; readonly steps: number; readonly waves: number }
  >
> = {
  low: { count: 3, steps: 320, waves: 4 },
  medium: { count: 4, steps: 320, waves: 4 },
  high: { count: 6, steps: 420, waves: 6 },
};

export function hashGuillocheSeed(seedStr: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createSeededGenerator(initialSeed: number) {
  let state = initialSeed === 0 ? 123456789 : initialSeed;
  const next = (): number => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const nextRange = (min: number, max: number): number =>
    min + next() * (max - min);
  const nextInt = (min: number, max: number): number =>
    Math.floor(nextRange(min, max + 1));
  return { next, nextRange, nextInt };
}

export function harmonicPseudoNoise(
  theta: number,
  seed: number,
  octaves = 3,
): number {
  let value = 0;
  let amplitude = 1;
  let frequency = 1;
  let maxAmp = 0;

  for (let o = 0; o < octaves; o += 1) {
    const phase = ((seed * (o + 1) * 9301 + 49297) % 233280) / 233280;
    value += Math.sin(theta * frequency + phase * Math.PI * 2) * amplitude;
    maxAmp += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }

  return value / maxAmp;
}

function buildRosettePoints(opts: {
  readonly cx: number;
  readonly cy: number;
  readonly r1: number;
  readonly r2: number;
  readonly d: number;
  readonly petals: number;
  readonly noiseAmp: number;
  readonly seed: number;
  readonly steps: number;
}): readonly RosettePoint[] {
  const points: RosettePoint[] = [];
  const maxTheta = Math.PI * 2 * opts.petals;
  const radDiff = opts.r1 - opts.r2;
  const ratio = radDiff / opts.r2;

  for (let i = 0; i <= opts.steps; i += 1) {
    const theta = (i / opts.steps) * maxTheta;
    const noiseVal =
      opts.noiseAmp > 0
        ? harmonicPseudoNoise(theta, opts.seed) * opts.noiseAmp
        : 0;
    const rawX = radDiff * Math.cos(theta) + opts.d * Math.cos(ratio * theta);
    const rawY = radDiff * Math.sin(theta) - opts.d * Math.sin(ratio * theta);
    const angle = Math.atan2(rawY, rawX);
    const radius = Math.hypot(rawX, rawY) + noiseVal;
    points.push({
      x: opts.cx + radius * Math.cos(angle),
      y: opts.cy + radius * Math.sin(angle),
    });
  }

  return points;
}

function buildWaveBandPoints(opts: {
  readonly startX: number;
  readonly endX: number;
  readonly baseY: number;
  readonly freq: number;
  readonly amp: number;
  readonly count: number;
  readonly spacing: number;
  readonly seed: number;
}): readonly (readonly RosettePoint[])[] {
  const steps = 80;
  const waves: (readonly RosettePoint[])[] = [];

  for (let c = 0; c < opts.count; c += 1) {
    const yOffset = opts.baseY + c * opts.spacing;
    const line: RosettePoint[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const progress = i / steps;
      const x = opts.startX + progress * (opts.endX - opts.startX);
      const theta = progress * Math.PI * 4 * opts.freq;
      const n = harmonicPseudoNoise(theta, opts.seed + c);
      const y = yOffset + Math.sin(theta) * opts.amp + n * (opts.amp * 0.4);
      line.push({ x, y });
    }
    waves.push(line);
  }

  return waves;
}

function resolvePaletteSlot(index: number): RosettePaletteSlot {
  if (index === 2) return "accent";
  if (index % 2 !== 0) return "secondary";
  return "primary";
}

function buildRosetteList(
  seedNum: number,
  rng: ReturnType<typeof createSeededGenerator>,
  spec: { readonly count: number; readonly steps: number },
  noiseAmp: number,
): readonly ProceduralRosette[] {
  const rosettes: ProceduralRosette[] = [];
  for (let index = 0; index < spec.count; index += 1) {
    const cx = rng.nextRange(-60, 916);
    const cy = rng.nextRange(-50, 590);
    const r1 = rng.nextRange(110, 320);
    const r2 = rng.nextRange(24, 72);
    const d = rng.nextRange(30, 85);
    const petals = rng.nextInt(4, 11);
    const seedOffset = seedNum + index * 107;
    const points = buildRosettePoints({
      cx,
      cy,
      r1,
      r2,
      d,
      petals,
      noiseAmp: noiseAmp * rng.nextRange(0.6, 1.2),
      seed: seedOffset,
      steps: spec.steps,
    });

    rosettes.push({
      id: `rosette-${index}-${seedOffset}`,
      cx,
      cy,
      r1,
      strokeWidth: rng.nextRange(0.6, 1.15),
      opacity: rng.nextRange(0.55, 0.9),
      paletteSlot: resolvePaletteSlot(index),
      points,
    });
  }
  return rosettes;
}

const GEOMETRY_CACHE = new Map<string, GuillocheGeometry>();

export function buildGuillocheGeometry(
  seed: string,
  density: GuillocheDensity = "medium",
  noiseIntensity = 0.5,
): GuillocheGeometry {
  const cacheKey = `${seed}|${density}|${String(noiseIntensity)}`;
  const hit = GEOMETRY_CACHE.get(cacheKey);
  if (hit) return hit;

  const seedNum = hashGuillocheSeed(seed);
  const rng = createSeededGenerator(seedNum);
  const spec = DENSITY_SPECS[density];
  const rosettes = buildRosetteList(seedNum, rng, spec, noiseIntensity * 16);

  const topWaves = buildWaveBandPoints({
    startX: -20,
    endX: 876,
    baseY: rng.nextRange(40, 120),
    freq: rng.nextRange(0.25, 0.5),
    amp: rng.nextRange(8, 16),
    count: spec.waves,
    spacing: rng.nextRange(4, 7),
    seed: seedNum + 303,
  });
  const bottomWaves = buildWaveBandPoints({
    startX: -20,
    endX: 876,
    baseY: rng.nextRange(400, 480),
    freq: rng.nextRange(0.25, 0.5),
    amp: rng.nextRange(7, 15),
    count: spec.waves,
    spacing: rng.nextRange(4, 7),
    seed: seedNum + 404,
  });

  const computed: GuillocheGeometry = {
    viewWidth: GUILLOCHE_VIEWBOX.width,
    viewHeight: GUILLOCHE_VIEWBOX.height,
    topWaves,
    bottomWaves,
    rosettes,
  };
  if (GEOMETRY_CACHE.size < 32) GEOMETRY_CACHE.set(cacheKey, computed);
  return computed;
}
