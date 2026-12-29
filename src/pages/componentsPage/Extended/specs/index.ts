import type { DedicatedSpec } from '../DedicatedDocPage';
import { buttonSpecs } from './buttons';
import { comboboxSpecs } from './combobox';
import { dataDisplaySpecs } from './dataDisplay';
import { feedbackSpecs } from './feedback';
import { inputSpecs } from './inputs';
import { layoutSpecs } from './layout';
import { mediaSpecs } from './media';
import { miscSpecs } from './miscellaneous';
import { navigationSpecs } from './navigation';
import { overlaySpecs } from './overlays';
import { typographySpecs } from './typography';

export const allDedicatedSpecs: Record<string, DedicatedSpec> = {
  ...buttonSpecs,
  ...mediaSpecs,
  ...inputSpecs,
  ...comboboxSpecs,
  ...overlaySpecs,
  ...dataDisplaySpecs,
  ...feedbackSpecs,
  ...navigationSpecs,
  ...layoutSpecs,
  ...typographySpecs,
  ...miscSpecs,
};

export const DEDICATED_SLUGS = Object.keys(allDedicatedSpecs);
