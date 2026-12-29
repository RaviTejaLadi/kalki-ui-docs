import type { BlockEntry } from '@/components/Blocks/blockTypes';
import BrandPaletteEditor from '@/components/Blocks/ColorDesign/BrandPaletteEditor';
import BrandPaletteEditorCode from '@/components/Blocks/ColorDesign/BrandPaletteEditor.tsx?raw';
import ThemeTokenTableCard from '@/components/Blocks/ColorDesign/ThemeTokenTableCard';
import ThemeTokenTableCardCode from '@/components/Blocks/ColorDesign/ThemeTokenTableCard.tsx?raw';
import GradientBuilderStudio from '@/components/Blocks/ColorDesign/GradientBuilderStudio';
import GradientBuilderStudioCode from '@/components/Blocks/ColorDesign/GradientBuilderStudio.tsx?raw';
import StudioLightWheel from '@/components/Blocks/ColorDesign/StudioLightWheel';
import StudioLightWheelCode from '@/components/Blocks/ColorDesign/StudioLightWheel.tsx?raw';
import SurfaceOpacityMixer from '@/components/Blocks/ColorDesign/SurfaceOpacityMixer';
import SurfaceOpacityMixerCode from '@/components/Blocks/ColorDesign/SurfaceOpacityMixer.tsx?raw';
import ShadowAngleControl from '@/components/Blocks/ColorDesign/ShadowAngleControl';
import ShadowAngleControlCode from '@/components/Blocks/ColorDesign/ShadowAngleControl.tsx?raw';
import SemanticSwatchBoard from '@/components/Blocks/ColorDesign/SemanticSwatchBoard';
import SemanticSwatchBoardCode from '@/components/Blocks/ColorDesign/SemanticSwatchBoard.tsx?raw';
import FeatureIconTileGrid from '@/components/Blocks/ColorDesign/FeatureIconTileGrid';
import FeatureIconTileGridCode from '@/components/Blocks/ColorDesign/FeatureIconTileGrid.tsx?raw';
import EditorialHeroScrim from '@/components/Blocks/ColorDesign/EditorialHeroScrim';
import EditorialHeroScrimCode from '@/components/Blocks/ColorDesign/EditorialHeroScrim.tsx?raw';
import PaywallBlurGate from '@/components/Blocks/ColorDesign/PaywallBlurGate';
import PaywallBlurGateCode from '@/components/Blocks/ColorDesign/PaywallBlurGate.tsx?raw';

export const colorDesignBlocks: BlockEntry[] = [
  {
    id: 'color-brand-editor',
    number: 121,
    title: "Brand Accent Color Picker",
    description: "Interactive ColorPicker card showing selected swatch preview and copyable hex readout.",
    variant: "Interactive",
    tags: ["color-picker","color-swatch","copy-button"],
    width: 'full',
    component: BrandPaletteEditor,
    code: BrandPaletteEditorCode,
  },
  {
    id: 'color-token-table',
    number: 122,
    title: "Editable Design Token Panel",
    description: "Modify primary, success, and warning hex tokens inline with ColorInput controls.",
    variant: "Settings",
    tags: ["color-input","color-swatch","tokens"],
    width: 'full',
    component: ThemeTokenTableCard,
    code: ThemeTokenTableCardCode,
  },
  {
    id: 'color-gradient-builder',
    number: 123,
    title: "Live CSS Gradient Studio",
    description: "Compose HueSlider, AlphaSlider, and AngleSlider to generate copy-ready CSS gradients.",
    variant: "Interactive",
    tags: ["hue-slider","alpha-slider","angle-slider"],
    width: 'full',
    component: GradientBuilderStudio,
    code: GradientBuilderStudioCode,
  },
  {
    id: 'color-light-wheel',
    number: 124,
    title: "Color Wheel Temperature Card",
    description: "HSL ColorWheel paired with intensity Slider for lighting or creative apps.",
    variant: "Interactive",
    tags: ["color-wheel","slider","studio"],
    width: 'full',
    component: StudioLightWheel,
    code: StudioLightWheelCode,
  },
  {
    id: 'color-opacity-mixer',
    number: 125,
    title: "Overlay Scrim Opacity Mixer",
    description: "Live preview tuning translucent glass Overlay density via AlphaSlider.",
    variant: "Interactive",
    tags: ["alpha-slider","overlay","color-swatch"],
    width: 'full',
    component: SurfaceOpacityMixer,
    code: SurfaceOpacityMixerCode,
  },
  {
    id: 'color-shadow-dial',
    number: 126,
    title: "Drop Shadow Angle Dial",
    description: "Adjust light-source angle smoothly with AngleSlider and copy generated CSS shadow.",
    variant: "Utility",
    tags: ["angle-slider","copy-button","shadow"],
    width: 'full',
    component: ShadowAngleControl,
    code: ShadowAngleControlCode,
  },
  {
    id: 'color-swatch-board',
    number: 127,
    title: "Brand Swatch Copy Board",
    description: "Responsive grid of ColorSwatch tokens with instant hex clipboard buttons.",
    variant: "Grid",
    tags: ["color-swatch","copy-button","palette"],
    width: 'full',
    component: SemanticSwatchBoard,
    code: SemanticSwatchBoardCode,
  },
  {
    id: 'color-theme-icons',
    number: 128,
    title: "Semantic Icon Feature Tiles",
    description: "Balanced capability grid anchored with soft, solid, and outline ThemeIcon tiles.",
    variant: "Grid",
    tags: ["theme-icon","features","grid"],
    width: 'full',
    component: FeatureIconTileGrid,
    code: FeatureIconTileGridCode,
  },
  {
    id: 'color-hero-scrim',
    number: 129,
    title: "Editorial Photo Hero Banner",
    description: "BackgroundImage banner maintaining legible white typography over photography via scrim.",
    variant: "Media",
    tags: ["background-image","hero","scrim"],
    width: 'full',
    component: EditorialHeroScrim,
    code: EditorialHeroScrimCode,
  },
  {
    id: 'color-paywall-gate',
    number: 130,
    title: "Blurred Feature Upgrade Gate",
    description: "Softly blur restricted previews underneath an opaque Overlay CTA card.",
    variant: "Overlay",
    tags: ["overlay","theme-icon","paywall"],
    width: 'full',
    component: PaywallBlurGate,
    code: PaywallBlurGateCode,
  },
];
