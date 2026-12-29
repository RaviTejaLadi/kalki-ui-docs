import type { BlockEntry } from '@/components/Blocks/blockTypes';
import GlobalRouteAutocomplete from '@/components/Blocks/ComboboxPickers/GlobalRouteAutocomplete';
import GlobalRouteAutocompleteCode from '@/components/Blocks/ComboboxPickers/GlobalRouteAutocomplete.tsx?raw';
import IssueLabelMultiSelect from '@/components/Blocks/ComboboxPickers/IssueLabelMultiSelect';
import IssueLabelMultiSelectCode from '@/components/Blocks/ComboboxPickers/IssueLabelMultiSelect.tsx?raw';
import CommandPaletteCombobox from '@/components/Blocks/ComboboxPickers/CommandPaletteCombobox';
import CommandPaletteComboboxCode from '@/components/Blocks/ComboboxPickers/CommandPaletteCombobox.tsx?raw';
import ShippingRegionCascader from '@/components/Blocks/ComboboxPickers/ShippingRegionCascader';
import ShippingRegionCascaderCode from '@/components/Blocks/ComboboxPickers/ShippingRegionCascader.tsx?raw';
import CloudFolderTreePicker from '@/components/Blocks/ComboboxPickers/CloudFolderTreePicker';
import CloudFolderTreePickerCode from '@/components/Blocks/ComboboxPickers/CloudFolderTreePicker.tsx?raw';
import TeamMentionComposer from '@/components/Blocks/ComboboxPickers/TeamMentionComposer';
import TeamMentionComposerCode from '@/components/Blocks/ComboboxPickers/TeamMentionComposer.tsx?raw';
import SeoKeywordsTagsCard from '@/components/Blocks/ComboboxPickers/SeoKeywordsTagsCard';
import SeoKeywordsTagsCardCode from '@/components/Blocks/ComboboxPickers/SeoKeywordsTagsCard.tsx?raw';
import CompactToolbarActions from '@/components/Blocks/ComboboxPickers/CompactToolbarActions';
import CompactToolbarActionsCode from '@/components/Blocks/ComboboxPickers/CompactToolbarActions.tsx?raw';
import ApiSecretCopyCard from '@/components/Blocks/ComboboxPickers/ApiSecretCopyCard';
import ApiSecretCopyCardCode from '@/components/Blocks/ComboboxPickers/ApiSecretCopyCard.tsx?raw';
import ShortcutGuidePanel from '@/components/Blocks/ComboboxPickers/ShortcutGuidePanel';
import ShortcutGuidePanelCode from '@/components/Blocks/ComboboxPickers/ShortcutGuidePanel.tsx?raw';

export const comboboxPickersBlocks: BlockEntry[] = [
  {
    id: 'combo-route-search',
    number: 141,
    title: "Route Jump Autocomplete Bar",
    description: "Keyboard-navigable Autocomplete search paired with macOS Kbd shortcut hint.",
    variant: "Interactive",
    tags: ["autocomplete","kbd","search"],
    width: 'full',
    component: GlobalRouteAutocomplete,
    code: GlobalRouteAutocompleteCode,
  },
  {
    id: 'combo-issue-labels',
    number: 142,
    title: "Issue Triage Label Picker",
    description: "Searchable MultiSelect assigning team labels with pill removal and save CTA.",
    variant: "Form",
    tags: ["multi-select","triage","labels"],
    width: 'full',
    component: IssueLabelMultiSelect,
    code: IssueLabelMultiSelectCode,
  },
  {
    id: 'combo-command-picker',
    number: 143,
    title: "Compound Command Palette",
    description: "Low-level Combobox primitives styled as a floating macOS action palette.",
    variant: "Interactive",
    tags: ["combobox","command","kbd"],
    width: 'full',
    component: CommandPaletteCombobox,
    code: CommandPaletteComboboxCode,
  },
  {
    id: 'combo-region-cascader',
    number: 144,
    title: "Multi-Column Region Cascader",
    description: "Hierarchical country/state selector emitting full selected value path.",
    variant: "Form",
    tags: ["cascader","shipping","hierarchy"],
    width: 'full',
    component: ShippingRegionCascader,
    code: ShippingRegionCascaderCode,
  },
  {
    id: 'combo-folder-tree-select',
    number: 145,
    title: "Save-To Folder TreeSelect",
    description: "Expandable folder dropdown for assigning asset destinations inside CMS apps.",
    variant: "Form",
    tags: ["tree-select","folders","cms"],
    width: 'full',
    component: CloudFolderTreePicker,
    code: CloudFolderTreePickerCode,
  },
  {
    id: 'combo-mention-composer',
    number: 146,
    title: "Collaborative Mention Comment Box",
    description: "Multi-prefix Mentions composer (`@` users and `#` channels) paired with Persona header.",
    variant: "Interactive",
    tags: ["mentions","persona","comments"],
    width: 'full',
    component: TeamMentionComposer,
    code: TeamMentionComposerCode,
  },
  {
    id: 'combo-seo-tags',
    number: 147,
    title: "SEO Keywords Tags Editor",
    description: "TagsInput collection manager with live count badge and copyable comma list.",
    variant: "Form",
    tags: ["tags-input","seo","copy-button"],
    width: 'full',
    component: SeoKeywordsTagsCard,
    code: SeoKeywordsTagsCardCode,
  },
  {
    id: 'combo-toolbar-actions',
    number: 148,
    title: "Hinted ActionIcon Toolbar",
    description: "Dense icon action strip wrapping ActionIcon triggers with accessible Tooltip labels.",
    variant: "Toolbar",
    tags: ["action-icon","tooltip","divider"],
    width: 'full',
    component: CompactToolbarActions,
    code: CompactToolbarActionsCode,
  },
  {
    id: 'combo-secret-copy',
    number: 149,
    title: "API Token Clipboard Panel",
    description: "Developer credential row combining masked key display, CopyButton, and Kbd hint.",
    variant: "Developer",
    tags: ["copy-button","kbd","api"],
    width: 'full',
    component: ApiSecretCopyCard,
    code: ApiSecretCopyCardCode,
  },
  {
    id: 'combo-shortcut-sheet',
    number: 150,
    title: "Compact Command Shortcuts Card",
    description: "Clean grouped keyboard reference sheet built with macOS raised Kbd keycaps.",
    variant: "Utility",
    tags: ["kbd","shortcuts","reference"],
    width: 'full',
    component: ShortcutGuidePanel,
    code: ShortcutGuidePanelCode,
  },
];
