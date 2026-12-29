import {
  LayoutGrid,
  Box,
  AlignVerticalSpaceAround,
  ChevronDown,
  UserCircle2,
  Tag,
  BadgeInfo,
  Table,
  List,
  Type,
  Highlighter,
  SquareMousePointer,
  Link,
  X,
  BarChart,
  AlertTriangle,
  LayoutPanelTop,
  Loader2,
  Layers,
  ScrollText,
  CreditCard,
  SplitSquareVertical,
  Heading,
  Image,
  Flag,
  FileJson,
  Target,
  Expand,
  NavigationIcon,
  SidebarClose,
  GalleryThumbnails,
  Puzzle,
  FileQuestion,
  Pilcrow,
  ListOrdered,
  Rows4,
  ToggleLeft,
  Inbox,
  RectangleHorizontal,
  Images,
  ListTree,
  Text,
  CheckSquare,
  ChevronDownSquare,
  CircleDot,
  ClipboardList,
  FileText,
  SlidersHorizontal,
  TextCursorInput,
  ToggleRight,
  Film,
  Sparkles,
  Wrench,
  Search,
  Sliders,
} from 'lucide-react';

import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React from 'react';

interface CategoryRoutesComponentList {
  label: string;
  path: string;
  description?: string;
  Icon?: React.ElementType;
}

interface CategorizedRoutesComponents {
  id: string;
  category: string;
  path?: string;
  components: CategoryRoutesComponentList[];
  Icon?: React.ElementType;
}

export const categorizedRoutesComponents: CategorizedRoutesComponents[] = [
  {
    id: 'buttons',
    category: 'Buttons',
    path: '/components/buttons-preview',
    Icon: SquareMousePointer,
    components: [
      {
        label: 'Button',
        description: 'Interactive elements used to trigger actions or events in the user interface.',
        path: '/components/button',
        Icon: SquareMousePointer,
      },
      {
        label: 'CloseButton',
        description:
          'A standardized, semantically designed button for dismissing modals, panels, or notifications with intuitive user experience considerations.',
        path: '/components/close-button',
        Icon: X,
      },
      {
        label: 'Link Button',
        description:
          'A hybrid component combining the functionality of a button with the navigation properties of a link, enabling seamless interaction and routing within web applications.',
        path: '/components/link-button',
        Icon: Link,
      },
      {
        label: 'LinkBar',
        description:
          'A responsive horizontal navigation component containing a group of related links or actions, optimized for clear user navigation and interaction.',
        path: '/components/link-bar',
        Icon: BarChart,
      },
      {
        label: 'Toggle',
        description:
          'Pressable toggle controls and toggle groups for single or multiple option selection with outline and size variants.',
        path: '/components/toggle',
        Icon: ToggleLeft,
      },
      {
        label: 'ActionIcon',
        description: 'Square icon-only action buttons with semantic variants and sizes.',
        path: '/components/action-icon',
        Icon: SquareMousePointer,
      },
      {
        label: 'CopyButton',
        description: 'Clipboard copy trigger with live copied state and render-prop support.',
        path: '/components/copy-button',
        Icon: ClipboardList,
      },
      {
        label: 'DownloadTrigger',
        description: 'Triggers client-side file downloads from strings, Blobs, URLs, or async factories.',
        path: '/components/download-trigger',
        Icon: Flag,
      },
      {
        label: 'FileButton',
        description: 'Headless render-prop wrapper connecting any trigger to a native file input.',
        path: '/components/file-button',
        Icon: FileText,
      },
    ],
  },
  {
    id: 'media',
    category: 'Media',
    path: '/components/media-preview',
    Icon: Film,
    components: [
      { label: 'ImageZoom', description: 'Hover lens and click-to-zoom image viewer.', path: '/components/image-zoom', Icon: Image },
      { label: 'ImageCropper', description: 'Aspect-ratio image cropper with drag controls.', path: '/components/image-cropper', Icon: Image },
      { label: 'ImageEditor', description: 'Brightness, contrast, rotation, and filter presets editor.', path: '/components/image-editor', Icon: Image },
      { label: 'Video', description: 'Responsive native HTML5 video with aspect ratio & fallback.', path: '/components/video', Icon: Film },
      { label: 'VideoPlayer', description: 'Advanced macOS video player with speed, scrub, and fullscreen.', path: '/components/video-player', Icon: Film },
      { label: 'AudioPlayer', description: 'Sleek audio playback bar with artwork and rate selector.', path: '/components/audio-player', Icon: Film },
      { label: 'MediaPlayer', description: 'Universal playlist player for audio and video queues.', path: '/components/media-player', Icon: Film },
      { label: 'VideoThumbnail', description: 'Clickable video card preview with duration badge.', path: '/components/video-thumbnail', Icon: Images },
      { label: 'FilePreview', description: 'Automatic MIME/extension preview card with download actions.', path: '/components/file-preview', Icon: FileText },
      { label: 'PDFViewer', description: 'Native scrollable PDF iframe viewer with toolbar.', path: '/components/pdf-viewer', Icon: FileText },
      { label: 'Lightbox', description: 'Fullscreen native dialog viewer for image/video galleries.', path: '/components/lightbox', Icon: Expand },
      { label: 'UploadPreview', description: 'Drag-drop upload zone with thumbnails and ObjectURL cleanup.', path: '/components/upload-preview', Icon: Images },
      { label: 'Waveform', description: 'Interactive SVG waveform with pointer and keyboard scrubbing.', path: '/components/waveform', Icon: BarChart },
      { label: 'CameraCapture', description: 'Live getUserMedia camera preview with snapshot capture.', path: '/components/camera-capture', Icon: Film },
      { label: 'ScreenCapture', description: 'Screen recorder using getDisplayMedia and MediaRecorder.', path: '/components/screen-capture', Icon: Film },
    ],
  },
  {
    id: 'inputsExtended',
    category: 'Inputs',
    path: '/components/inputs-preview',
    Icon: Sliders,
    components: [
      { label: 'PasswordInput', description: 'Password input with toggle and strength meter.', path: '/components/password-input', Icon: TextCursorInput },
      { label: 'NumberInput', description: 'Numeric spinbutton with steppers, clamping, and adornments.', path: '/components/number-input', Icon: SlidersHorizontal },
      { label: 'PhoneInput', description: 'Country dial-code selector paired with type="tel".', path: '/components/phone-input', Icon: TextCursorInput },
      { label: 'PinInput', description: 'Single-input OTP/PIN control styled as segmented slots.', path: '/components/pin-input', Icon: CheckSquare },
      { label: 'MaskInput', description: 'Pattern-masked input for phone, license, and code strings.', path: '/components/mask-input', Icon: TextCursorInput },
      { label: 'JsonInput', description: 'JSON textarea with live syntax validation and formatter.', path: '/components/json-input', Icon: FileJson },
      { label: 'FileInput', description: 'Native file picker input with clearable summary.', path: '/components/file-input', Icon: FileText },
      { label: 'Chip', description: 'Selectable pill chips supporting single and multi groups.', path: '/components/chip', Icon: Tag },
      { label: 'SegmentedControl', description: 'macOS radiogroup segmented control with Arrow keys.', path: '/components/segmented-control', Icon: ToggleRight },
      { label: 'Rating', description: 'Accessible star rating with half-star fractions.', path: '/components/rating', Icon: Sparkles },
      { label: 'RangeSlider', description: 'Dual-thumb numeric range slider.', path: '/components/range-slider', Icon: SlidersHorizontal },
      { label: 'HueSlider', description: 'Rainbow 0–360° hue slider.', path: '/components/hue-slider', Icon: Sliders },
      { label: 'AlphaSlider', description: 'Checkerboard opacity slider.', path: '/components/alpha-slider', Icon: Sliders },
      { label: 'AngleSlider', description: 'Interactive circular 0–359° dial.', path: '/components/angle-slider', Icon: CircleDot },
      { label: 'ColorWheel', description: 'Interactive HSL color wheel.', path: '/components/color-wheel', Icon: CircleDot },
      { label: 'ColorPicker', description: 'SV picker with Hue/Alpha sliders and swatches.', path: '/components/color-picker', Icon: Sparkles },
      { label: 'ColorInput', description: 'Hex color input with popover picker & EyeDropper.', path: '/components/color-input', Icon: Sparkles },
    ],
  },
  {
    id: 'combobox',
    category: 'Combobox',
    path: '/components/combobox-preview',
    Icon: Search,
    components: [
      { label: 'Autocomplete', description: 'Live-filtering suggestion combobox.', path: '/components/autocomplete', Icon: Search },
      { label: 'MultiSelect', description: 'Searchable pill-based multi-select dropdown.', path: '/components/multi-select', Icon: List },
      { label: 'Combobox', description: 'Composable low-level combobox primitives.', path: '/components/combobox', Icon: Search },
      { label: 'Cascader', description: 'Multi-column hierarchical category selector.', path: '/components/cascader', Icon: ListTree },
      { label: 'TreeSelect', description: 'Expandable tree dropdown selector.', path: '/components/tree-select', Icon: ListTree },
      { label: 'Mentions', description: 'Textarea with @ and # suggestion popovers.', path: '/components/mentions', Icon: Pilcrow },
      { label: 'TagsInput', description: 'Free-form tag chip input.', path: '/components/tags-input', Icon: Tag },
    ],
  },
  {
    id: 'overlays',
    category: 'Overlays',
    path: '/components/overlays-preview',
    Icon: LayoutPanelTop,
    components: [
      { label: 'Popover', description: 'Accessible floating content panel with optional arrow.', path: '/components/popover', Icon: LayoutPanelTop },
      { label: 'Tooltip', description: 'Delayed hover/focus micro-label.', path: '/components/tooltip', Icon: BadgeInfo },
      { label: 'HoverCard', description: 'Rich hover preview card.', path: '/components/hover-card', Icon: CreditCard },
      { label: 'Menu', description: 'Dropdown menu with keyboard nav and submenus.', path: '/components/menu', Icon: List },
      { label: 'Menubar', description: 'Desktop horizontal menu bar.', path: '/components/menubar', Icon: BarChart },
      { label: 'FloatingIndicator', description: 'Animated sliding selection pill.', path: '/components/floating-indicator', Icon: Target },
      { label: 'ActionBar', description: 'Bottom bulk-selection floating action bar.', path: '/components/action-bar', Icon: BarChart },
      { label: 'Dialog', description: 'Floating non-blocking corner dialog panel.', path: '/components/dialog', Icon: LayoutPanelTop },
      { label: 'FloatingWindow', description: 'Draggable macOS inspector window.', path: '/components/floating-window', Icon: LayoutPanelTop },
      { label: 'LoadingOverlay', description: 'Frosted spinner overlay blocking interaction.', path: '/components/loading-overlay', Icon: Loader2 },
      { label: 'Overlay', description: 'Reusable frosted backdrop scrim.', path: '/components/overlay', Icon: Layers },
    ],
  },
  {
    id: 'forms',
    category: 'Forms',
    path: '/components/forms-preview',
    Icon: ClipboardList,
    components: [
      {
        label: 'Form',
        description:
          'Accessible form container, FieldSet, FieldLegend, and FormField primitives with post-interaction ARIA validation syncing.',
        path: '/components/form',
        Icon: ClipboardList,
      },
      {
        label: 'Input',
        description:
          'Single-line macOS text input with variants, sizes, icon adornments, clear button, and accessible password reveal toggle.',
        path: '/components/input',
        Icon: TextCursorInput,
      },
      {
        label: 'Textarea',
        description:
          'Multiline text field preserving native resizing with optional auto-resize and live character counter.',
        path: '/components/textarea',
        Icon: FileText,
      },
      {
        label: 'Checkbox',
        description:
          'Native checkbox styled for macOS with cross-browser checked and indeterminate states plus linked helper descriptions.',
        path: '/components/checkbox',
        Icon: CheckSquare,
      },
      {
        label: 'Radio Group',
        description:
          'Semantic fieldset-backed radio group with standard and elevated card selection layouts.',
        path: '/components/radio-group',
        Icon: CircleDot,
      },
      {
        label: 'Switch',
        description:
          'Authentic macOS Sequoia pill toggle switch backed by native checkbox role="switch" semantics.',
        path: '/components/switch',
        Icon: ToggleRight,
      },
      {
        label: 'Select',
        description:
          'Native accessible select control styled like a macOS pop-up button with options array and optgroup support.',
        path: '/components/select',
        Icon: ChevronDownSquare,
      },
      {
        label: 'Slider',
        description:
          'Cross-browser native range slider with synced filled track progress, formatted value readout, and aria-valuetext.',
        path: '/components/slider',
        Icon: SlidersHorizontal,
      },
      {
        label: 'Label',
        description:
          'Accessible form label supporting required asterisk, optional indicator, disabled styling, and size presets.',
        path: '/components/label',
        Icon: Tag,
      },
    ],
  },
  {
    id: 'dataDisplay',
    category: 'Data Display',
    Icon: Table,
    components: [
      {
        label: 'Avatar',
        description:
          'Graphical representations of users, typically displayed as profile pictures or icons, supporting personalization and user identification in web interfaces.',
        path: '/components/avatar',
        Icon: UserCircle2,
      },
      {
        label: 'Badge',
        description:
          'Compact visual indicators used to highlight contextual information, status updates, or numerical counts with responsive design principles.',
        path: '/components/badge',
        Icon: BadgeInfo,
      },
      {
        label: 'List Group',
        description:
          'Flexible components for rendering collections of items in various formats, supporting dynamic content rendering and accessibility standards.',
        path: '/components/list-group',
        Icon: Rows4,
      },
      {
        label: 'Ordered List',
        description:
          'Flexible components for rendering collections of items in various formats, supporting dynamic content rendering and accessibility standards.',
        path: '/components/ordered-list',
        Icon: ListOrdered,
      },
      {
        label: 'Unordered List',
        description:
          'Flexible components for rendering collections of items in various formats, supporting dynamic content rendering and accessibility standards.',
        path: '/components/un-ordered-list',
        Icon: List,
      },
      {
        label: 'Table',
        description:
          'Advanced data grid components for displaying structured information with enhanced features like responsive layouts, client-side sorting, filtering, and pagination.',
        path: '/components/table',
        Icon: ViewColumnsIcon,
      },
      {
        label: 'Tag',
        description:
          'Lightweight, customizable label components used for content categorization, filtering, metadata display, and enhancing semantic markup.',
        path: '/components/tag',
        Icon: Tag,
      },
      { label: 'QRCode', description: 'Pure TS SVG QR code generator.', path: '/components/qr-code', Icon: LayoutGrid },
      { label: 'Stat', description: 'KPI metric card with delta chips.', path: '/components/stat', Icon: BarChart },
      { label: 'RollingNumber', description: 'Animated tabular counter.', path: '/components/rolling-number', Icon: BarChart },
      { label: 'Timeline', description: 'Vertical milestone timeline.', path: '/components/timeline', Icon: ListTree },
      { label: 'Persona', description: 'User identity row with presence dot.', path: '/components/persona', Icon: UserCircle2 },
      { label: 'NumberFormatter', description: 'Locale-aware Intl number formatter.', path: '/components/number-formatter', Icon: Type },
      { label: 'Kbd', description: 'Raised macOS keycap chips.', path: '/components/kbd', Icon: SquareMousePointer },
      { label: 'ColorSwatch', description: 'Color & transparency swatch.', path: '/components/color-swatch', Icon: Sparkles },
      { label: 'Indicator', description: 'Corner status dot & counter badge.', path: '/components/indicator', Icon: BadgeInfo },
      { label: 'ThemeIcon', description: 'Consistent tinted icon tile.', path: '/components/theme-icon', Icon: Sparkles },
      { label: 'Spoiler', description: 'Collapsible long-text container.', path: '/components/spoiler', Icon: Expand },
      { label: 'OverflowList', description: 'Collapses extra items into +N badge.', path: '/components/overflow-list', Icon: List },
      { label: 'BackgroundImage', description: 'Background image surface with scrim.', path: '/components/background-image', Icon: Image },
      { label: 'CompareSlider', description: 'Generic split comparison slider.', path: '/components/compare-slider', Icon: SplitSquareVertical },
    ],
  },
  {
    id: 'feedbackAndOverlays',
    category: 'Feedback and Overlays',
    Icon: AlertTriangle,
    components: [
      {
        label: 'Alert',
        description:
          'Informational and contextual messaging system to notify users of important application states, errors, or system-wide communications with accessibility considerations.',
        path: '/components/alert',
        Icon: AlertTriangle,
      },
      {
        label: 'Empty',
        description:
          'Composable empty-state surfaces for missing data, no-results, and first-run experiences with optional media and actions.',
        path: '/components/empty',
        Icon: Inbox,
      },
      {
        label: 'Modal',
        description:
          'Programmatically controlled overlay windows that interrupt the main application workflow, requiring explicit user interaction and supporting complex interaction patterns.',
        path: '/components/modal',
        Icon: LayoutPanelTop,
      },
      // {
      //   label: 'Popover',
      //   description:
      //     'Dynamically positioned floating containers that provide contextual information, tooltips, or additional details adjacent to trigger elements with responsive positioning.',
      //   path: '/components/popover',
      //   Icon: AlignCenter,
      // },
      {
        label: 'Skeleton',
        description: 'Animated loading placeholders that reserve layout space while content is fetched or processed.',
        path: '/components/skeleton',
        Icon: RectangleHorizontal,
      },
      {
        label: 'Spinner',
        description:
          'Animated loading indicators providing visual feedback during asynchronous operations, improving perceived performance and user experience during data fetching or processing.',
        path: '/components/spinner',
        Icon: Loader2,
      },
      { label: 'Loader', description: 'Spinner, dots, and bars loading variants.', path: '/components/loader', Icon: Loader2 },
      { label: 'Notification', description: 'macOS status notification cards.', path: '/components/notification', Icon: AlertTriangle },
      { label: 'Progress', description: 'Stacked & indeterminate progress bars.', path: '/components/progress', Icon: BarChart },
      { label: 'RingProgress', description: 'Circular multi-section SVG gauge.', path: '/components/ring-progress', Icon: CircleDot },
      { label: 'SemiCircleProgress', description: '180° arch progress gauge.', path: '/components/semi-circle-progress', Icon: CircleDot },
    ],
  },
  {
    id: 'navigation',
    category: 'Navigation',
    Icon: NavigationIcon,
    components: [
      {
        label: 'Breadcrumb',
        description:
          'Hierarchical navigation component providing clear user context and efficient site traversal with responsive and accessible design.',
        path: '/components/breadcrumb',
        Icon: Target,
      },
      {
        label: 'Carousel',
        description:
          'Interactive content slider supporting responsive image and content presentations with advanced navigation and autoplay capabilities.',
        path: '/components/carousel',
        Icon: GalleryThumbnails,
      },
      {
        label: 'Drawer',
        description:
          'Sliding panel navigation component with advanced gesture support, providing off-canvas menu and content interaction patterns.',
        path: '/components/drawer',
        Icon: SidebarClose,
      },
      {
        label: 'Dropdown',
        description:
          'Advanced selection interface allowing users to choose from a list of options with support for search, grouping, and dynamic content rendering.',
        path: '/components/dropdown',
        Icon: ChevronDown,
      },
      {
        label: 'Link',
        description:
          'Accessible navigation link component for in-app routing and external destinations with consistent styling.',
        path: '/components/link',
        Icon: Link,
      },
      {
        label: 'Stepper',
        description:
          'Vertical step indicator for guides, onboarding, and sequential documentation with optional descriptions and code blocks.',
        path: '/components/stepper',
        Icon: ListTree,
      },
      {
        label: 'Tabs',
        description:
          'Flexible content organization component supporting dynamic, accessible tab interfaces with responsive design and keyboard navigation.',
        path: '/components/tabs',
        Icon: CreditCard,
      },
      {
        label: 'Text Carousel',
        description: 'Lightweight text announcement carousel with previous/next controls and optional autoplay.',
        path: '/components/text-carousel',
        Icon: Text,
      },
      { label: 'Burger', description: 'Animated hamburger-to-X toggle button.', path: '/components/burger', Icon: List },
      { label: 'NavLink', description: 'Nested sidebar navigation link row.', path: '/components/nav-link', Icon: NavigationIcon },
      { label: 'Pagination', description: 'Smart ellipsis page navigation bar.', path: '/components/pagination', Icon: ChevronDown },
      { label: 'TableOfContents', description: 'Auto-synced heading outline.', path: '/components/table-of-contents', Icon: ListTree },
      { label: 'Tree', description: 'Expandable hierarchical tree view.', path: '/components/tree', Icon: ListTree },
    ],
  },
  {
    id: 'layout',
    category: 'Layout',
    path: '/components/layout-preview',
    Icon: LayoutGrid,
    components: [
      {
        label: 'Box',
        description:
          'Fundamental layout primitive for creating flexible, responsive container components with configurable spacing and alignment.',
        path: '/components/box',
        Icon: Box,
      },
      {
        label: 'Stack',
        description:
          'Flexible layout component for creating responsive vertical or horizontal element arrangements with intelligent spacing and alignment controls.',
        path: '/components/stack',
        Icon: AlignVerticalSpaceAround,
      },
      { label: 'AppShell', description: 'Responsive header/navbar/aside/footer/main frame.', path: '/components/app-shell', Icon: LayoutGrid },
      { label: 'AspectRatio', description: 'Fixed width-to-height ratio box.', path: '/components/aspect-ratio', Icon: RectangleHorizontal },
      { label: 'Center', description: 'Horizontal & vertical centering helper.', path: '/components/center', Icon: Target },
      { label: 'Grid', description: '12-column responsive CSS grid.', path: '/components/grid', Icon: LayoutGrid },
      { label: 'Group', description: 'Horizontal grouping & grow toolbar.', path: '/components/group', Icon: Rows4 },
      { label: 'SimpleGrid', description: 'Equal-width responsive multi-column grid.', path: '/components/simple-grid', Icon: LayoutGrid },
    ],
  },
  {
    id: 'pages',
    category: 'Pages',
    Icon: FileQuestion,
    components: [
      {
        label: 'Error Pages',
        description:
          'Comprehensive error handling and empty state components for managing unexpected application scenarios with informative and user-friendly interfaces.',
        path: '/components/nonIdealState',
        Icon: AlertTriangle,
      },
    ],
  },
  {
    id: 'surfaces',
    category: 'Surfaces',
    Icon: Layers,
    components: [
      {
        label: 'Accordion',
        description:
          'Expandable content container supporting hierarchical information display with smooth animations and accessibility considerations.',
        path: '/components/accordion',
        Icon: ScrollText,
      },
      {
        label: 'Banner',
        description:
          'Prominent, dismissible notification surface for delivering site-wide messages, alerts, and important communications.',
        path: '/components/banner',
        Icon: Flag,
      },
      {
        label: 'Cards',
        description:
          'Flexible, modular content containers supporting various layout strategies, interactive states, and responsive design patterns.',
        path: '/components/cards',
        Icon: CreditCard,
      },
      {
        label: 'Content Scrollable',
        description:
          'Advanced scrolling container with enhanced performance, virtualization support, and smooth scrolling behavior for large content sets.',
        path: '/components/content-scrollable',
        Icon: ScrollText,
      },
      {
        label: 'Figure',
        description:
          'Semantic media container supporting responsive image display, captions, and accessibility-enhanced content presentation.',
        path: '/components/figure',
        Icon: Image,
      },
      {
        label: 'Gallery',
        description:
          'Flexible media gallery layouts supporting grid, masonry, carousel, asymmetric, and compact patterns.',
        path: '/components/gallery',
        Icon: Images,
      },
      {
        label: 'JSON Viewer',
        description:
          'Interactive data exploration tool for rendering structured JSON data with syntax highlighting, collapsible sections, and copy functionality.',
        path: '/components/json-viewer',
        Icon: FileJson,
      },
      {
        label: 'Section Header',
        description:
          'Responsive typography component for creating consistent, semantically structured section headings with advanced styling capabilities.',
        path: '/components/section-header',
        Icon: Heading,
      },
      {
        label: 'Splitter',
        description:
          'Interactive layout divider enabling dynamic user-controlled resizing of adjacent content panes with responsive design support.',
        path: '/components/splitter',
        Icon: SplitSquareVertical,
      },
    ],
  },
  {
    id: 'typography',
    category: 'Typography',
    Icon: Type,
    components: [
      {
        label: 'Heading',
        description: 'Headings are titles or subtitles that you want to display on a webpage.',
        path: '/components/heading',
        Icon: Heading,
      },
      {
        label: 'Highlighter',
        description:
          'Highlight specific words or phrases in a string with customizable color, variant, and emphasis styles.',
        path: '/components/highlighter',
        Icon: Highlighter,
      },
      {
        label: 'Paragraph',
        description:
          'A paragraph always starts on a new line, and browsers automatically add some white space (a margin) before and after a paragraph.',
        path: '/components/paragraph',
        Icon: Pilcrow,
      },
      {
        label: 'Text Highlighter',
        description:
          'Advanced text annotation utility for dynamically marking and styling text segments with customizable highlighting strategies.',
        path: '/components/text-highlighter',
        Icon: Highlighter,
      },
      { label: 'Blockquote', description: 'Editorial callout quote with citation.', path: '/components/blockquote', Icon: Pilcrow },
      { label: 'Mark', description: 'Inline semantic <mark> highlighter.', path: '/components/mark', Icon: Highlighter },
    ],
  },
  {
    id: 'miscellaneous',
    category: 'Miscellaneous',
    path: '/components/miscellaneous-preview',
    Icon: Wrench,
    components: [
      { label: 'Collapse', description: 'Smooth CSS grid-row disclosure.', path: '/components/collapse', Icon: ChevronDown },
      { label: 'Divider', description: 'Hairline separator with dashed/dotted & labels.', path: '/components/divider', Icon: Rows4 },
      { label: 'Marquee', description: 'Accessible continuous ticker with Pause/Play.', path: '/components/marquee', Icon: ScrollText },
      { label: 'Toolbar', description: 'Grouped editor action toolbar.', path: '/components/toolbar', Icon: Wrench },
    ],
  },
  {
    id: 'utils',
    category: 'Utils',
    Icon: Puzzle,
    components: [
      {
        label: 'FullScreen Toggle',
        description:
          'Adaptive control for managing viewport modes, supporting immersive content experiences across different device types.',
        path: '/components/full-screen-toggle',
        Icon: Expand,
      },
    ],
  },
];
