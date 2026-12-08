import {
    motionScheme,
    motionSchemeTokens,
    type MotionProperty,
    type MotionScheme,
    type MotionSpeed,
} from "./tokens";

/** Shared YAKAD defaults for the spring simulator. */
export const motionSpringTokens = {
    mass: 1,
    velocity: 0,
    restSpeedThreshold: 0.01,
    restDelta: 0.01,
    frameRate: 60,
    maxDurationMs: 2000,
} as const;

export interface SpringConfig {
    stiffness: number;
    /** Dimensionless damping ratio. 1 is critically damped. */
    dampingRatio: number;
    mass: number;
    /** Initial velocity in units per second. */
    velocity: number;
    restSpeedThreshold: number;
    restDelta: number;
}

export type SpringConfigOverrides = Partial<SpringConfig>;

export interface SpringFrame {
    offset: number;
    value: number;
}

export interface SpringSimulationOptions {
    frameRate?: number;
    maxDurationMs?: number;
}

function validateSpringConfig(config: SpringConfig): SpringConfig {
    if (!Number.isFinite(config.stiffness) || config.stiffness <= 0) {
        throw new RangeError("Spring stiffness must be a positive finite number");
    }
    if (!Number.isFinite(config.dampingRatio) || config.dampingRatio < 0) {
        throw new RangeError("Spring dampingRatio must be a non-negative finite number");
    }
    if (!Number.isFinite(config.mass) || config.mass <= 0) {
        throw new RangeError("Spring mass must be a positive finite number");
    }
    if (!Number.isFinite(config.velocity)) {
        throw new RangeError("Spring velocity must be a finite number");
    }
    if (!Number.isFinite(config.restSpeedThreshold) || config.restSpeedThreshold <= 0) {
        throw new RangeError("Spring restSpeedThreshold must be a positive finite number");
    }
    if (!Number.isFinite(config.restDelta) || config.restDelta <= 0) {
        throw new RangeError("Spring restDelta must be a positive finite number");
    }

    return config;
}

/**
 * Resolve a spring preset from the selected Material motion scheme.
 * The source token's `damping` value is interpreted as a damping ratio.
 */
export function resolveSpringConfig(
    speed: MotionSpeed = "default",
    property: MotionProperty = "spatial",
    scheme: MotionScheme = motionScheme,
    overrides: SpringConfigOverrides = {},
): SpringConfig {
    const preset = motionSchemeTokens[scheme][speed][property];

    return validateSpringConfig({
        stiffness: preset.stiffness,
        dampingRatio: preset.damping,
        mass: motionSpringTokens.mass,
        velocity: motionSpringTokens.velocity,
        restSpeedThreshold: motionSpringTokens.restSpeedThreshold,
        restDelta: motionSpringTokens.restDelta,
        ...overrides,
    });
}

/**
 * Simulate a one-dimensional damped spring without browser APIs.
 * The result can be consumed by Web Animations or another animation runtime.
 */
export function simulateSpring(
    from: number,
    to: number,
    config: SpringConfig,
    options: SpringSimulationOptions = {},
): SpringFrame[] {
    if (!Number.isFinite(from) || !Number.isFinite(to)) {
        throw new TypeError("Spring endpoints must be finite numbers");
    }

    validateSpringConfig(config);

    const frameRate = options.frameRate ?? motionSpringTokens.frameRate;
    const maxDurationMs = options.maxDurationMs ?? motionSpringTokens.maxDurationMs;

    if (!Number.isInteger(frameRate) || frameRate < 1 || frameRate > 240) {
        throw new RangeError("Spring frameRate must be an integer between 1 and 240");
    }
    if (!Number.isFinite(maxDurationMs) || maxDurationMs <= 0 || maxDurationMs > 10000) {
        throw new RangeError("Spring maxDurationMs must be between 0 and 10000 milliseconds");
    }

    if (from === to) {
        return [
            { offset: 0, value: from },
            { offset: 1, value: to },
        ];
    }

    const substepsPerFrame = 4;
    const stepDuration = 1 / (frameRate * substepsPerFrame);
    const sampleInterval = 1 / frameRate;
    const maxSteps = Math.ceil((maxDurationMs / 1000) / stepDuration);
    const dampingCoefficient =
        2 * config.dampingRatio * Math.sqrt(config.stiffness * config.mass);

    let value = from;
    let velocity = config.velocity;
    let elapsed = 0;
    let nextSample = sampleInterval;
    let settled = false;

    const samples: Array<{ time: number; value: number }> = [
        { time: 0, value: from },
    ];

    for (let step = 0; step < maxSteps; step += 1) {
        const displacement = value - to;
        const acceleration = (
            -config.stiffness * displacement - dampingCoefficient * velocity
        ) / config.mass;

        // Semi-implicit Euler with four substeps per output frame for stability.
        velocity += acceleration * stepDuration;
        value += velocity * stepDuration;
        elapsed += stepDuration;

        if (elapsed + Number.EPSILON >= nextSample) {
            samples.push({ time: elapsed, value });
            nextSample += sampleInterval;
        }

        if (
            Math.abs(velocity) <= config.restSpeedThreshold &&
            Math.abs(to - value) <= config.restDelta
        ) {
            settled = true;
            break;
        }
    }

    if (!settled) {
        throw new Error(
            `Spring did not settle within ${maxDurationMs}ms; increase maxDurationMs or adjust the spring config`,
        );
    }

    samples.push({ time: elapsed, value: to });
    const duration = elapsed || stepDuration;

    return samples.map((sample, index) => ({
        offset: index === 0 ? 0 : index === samples.length - 1 ? 1 : sample.time / duration,
        value: index === samples.length - 1 ? to : sample.value,
    }));
}
