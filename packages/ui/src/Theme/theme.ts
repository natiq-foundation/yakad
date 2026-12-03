
import { elevationTokens, elevationSurfaceRoles } from "./elevation/tokens";
import { layoutTokens } from "./layout/tokens";
import { motionTokens, motionSystemTokens } from "./motion/tokens";
import { shapeTokens } from "./shape/tokens";
import { stateTokens } from "./state/tokens";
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
    },
    shape: shapeTokens,
    elevation: elevationTokens,
    elevationSurfaceRoles,
    motion: motionTokens,
    motionSystem: motionSystemTokens,
    state: stateTokens,
    layout: layoutTokens,
    component: componentCssTokens,
} as const;

export type ThemeTokens = typeof themeTokens;
