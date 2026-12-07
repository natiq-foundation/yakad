
import { elevationTokens, elevationSurfaceRoles } from "./elevation/tokens";
import { layoutTokens } from "./layout/tokens";
import { motionTokens, motionSchemeTokens, motionSystemTokens } from "./motion/tokens";
import { motionSpringTokens } from "./motion/spring";
import { shapeTokens } from "./shape/tokens";
import { shapeMorphTokens } from "./shape/morph";
import { stateTokens } from "./state/tokens";
import { densityTokens } from "./density/tokens";
import { typographyAxisTokens } from "./typography/axes";
import {
    typographyTokens,
    emphasizedTypographyTokens,
    typefaceTokens,
} from "./typography/tokens";
import { componentCssTokens } from "./component/css-tokens";

export const themeTokens = {
    typography: {
        typeface: typefaceTokens,
        scale: typographyTokens,
        emphasized: emphasizedTypographyTokens,
        axes: typographyAxisTokens,
    },
    shape: shapeTokens,
    shapeMorph: shapeMorphTokens,
    elevation: elevationTokens,
    elevationSurfaceRoles,
    motion: motionTokens,
    motionSchemes: motionSchemeTokens,
    motionSystem: motionSystemTokens,
    motionSpring: motionSpringTokens,
    state: stateTokens,
    layout: layoutTokens,
    density: densityTokens,
    component: componentCssTokens,
} as const;

export type ThemeTokens = typeof themeTokens;
