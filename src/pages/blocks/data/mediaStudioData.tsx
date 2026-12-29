import type { BlockEntry } from '@/components/Blocks/blockTypes';
import ProductZoomInspector from '@/components/Blocks/MediaStudio/ProductZoomInspector';
import ProductZoomInspectorCode from '@/components/Blocks/MediaStudio/ProductZoomInspector.tsx?raw';
import StudioLensCompare from '@/components/Blocks/MediaStudio/StudioLensCompare';
import StudioLensCompareCode from '@/components/Blocks/MediaStudio/StudioLensCompare.tsx?raw';
import AvatarCropDialogCard from '@/components/Blocks/MediaStudio/AvatarCropDialogCard';
import AvatarCropDialogCardCode from '@/components/Blocks/MediaStudio/AvatarCropDialogCard.tsx?raw';
import BannerCropStudio from '@/components/Blocks/MediaStudio/BannerCropStudio';
import BannerCropStudioCode from '@/components/Blocks/MediaStudio/BannerCropStudio.tsx?raw';
import PhotoGradingWorkspace from '@/components/Blocks/MediaStudio/PhotoGradingWorkspace';
import PhotoGradingWorkspaceCode from '@/components/Blocks/MediaStudio/PhotoGradingWorkspace.tsx?raw';
import ResponsiveVideoCard from '@/components/Blocks/MediaStudio/ResponsiveVideoCard';
import ResponsiveVideoCardCode from '@/components/Blocks/MediaStudio/ResponsiveVideoCard.tsx?raw';
import GlassVideoTheater from '@/components/Blocks/MediaStudio/GlassVideoTheater';
import GlassVideoTheaterCode from '@/components/Blocks/MediaStudio/GlassVideoTheater.tsx?raw';
import PodcastEpisodePlayer from '@/components/Blocks/MediaStudio/PodcastEpisodePlayer';
import PodcastEpisodePlayerCode from '@/components/Blocks/MediaStudio/PodcastEpisodePlayer.tsx?raw';
import CourseMediaPlaylist from '@/components/Blocks/MediaStudio/CourseMediaPlaylist';
import CourseMediaPlaylistCode from '@/components/Blocks/MediaStudio/CourseMediaPlaylist.tsx?raw';
import VideoLibraryShelf from '@/components/Blocks/MediaStudio/VideoLibraryShelf';
import VideoLibraryShelfCode from '@/components/Blocks/MediaStudio/VideoLibraryShelf.tsx?raw';

export const mediaStudioBlocks: BlockEntry[] = [
  {
    id: 'media-product-zoom',
    number: 101,
    title: "Product Lens Zoom Card",
    description: "E-commerce gallery card pairing hover ImageZoom with rating, specs, and quick action.",
    variant: "Interactive",
    tags: ["image-zoom","ecommerce","lens","rating"],
    width: 'full',
    component: ProductZoomInspector,
    code: ProductZoomInspectorCode,
  },
  {
    id: 'media-lens-compare',
    number: 102,
    title: "Split Grading & Lens Review",
    description: "Switch between CompareSlider wipe and lens inspection mode for photography workflows.",
    variant: "Media",
    tags: ["compare-slider","image-zoom","segmented-control"],
    width: 'full',
    component: StudioLensCompare,
    code: StudioLensCompareCode,
  },
  {
    id: 'media-avatar-crop',
    number: 103,
    title: "Avatar Crop Studio Card",
    description: "Square 1:1 ImageCropper card framed for profile photo uploads with export status.",
    variant: "Interactive",
    tags: ["image-cropper","avatar","profile"],
    width: 'full',
    component: AvatarCropDialogCard,
    code: AvatarCropDialogCardCode,
  },
  {
    id: 'media-banner-crop',
    number: 104,
    title: "Widescreen Banner Cropper",
    description: "16:9 social cover cropper paired with live AspectRatio reference metadata.",
    variant: "Editor",
    tags: ["image-cropper","banner","16:9"],
    width: 'full',
    component: BannerCropStudio,
    code: BannerCropStudioCode,
  },
  {
    id: 'media-photo-editor',
    number: 105,
    title: "Photo Adjustment Workbench",
    description: "Full inline ImageEditor panel with presets, transforms, and PNG download header.",
    variant: "Editor",
    tags: ["image-editor","filters","canvas","export"],
    width: 'full',
    component: PhotoGradingWorkspace,
    code: PhotoGradingWorkspaceCode,
  },
  {
    id: 'media-video-showcase',
    number: 106,
    title: "Release Clip Video Card",
    description: "Zero-CLS Video player card with poster image, version badge, and share link copy.",
    variant: "Media",
    tags: ["video","poster","copy-button"],
    width: 'full',
    component: ResponsiveVideoCard,
    code: ResponsiveVideoCardCode,
  },
  {
    id: 'media-video-theater',
    number: 107,
    title: "Theater Video Player & Queue",
    description: "Custom VideoPlayer paired with a responsive row of VideoThumbnail chapter cards.",
    variant: "Showcase",
    tags: ["video-player","video-thumbnail","theater"],
    width: 'full',
    component: GlassVideoTheater,
    code: GlassVideoTheaterCode,
  },
  {
    id: 'media-podcast-player',
    number: 108,
    title: "Podcast & Waveform Deck",
    description: "AudioPlayer synchronized visually with an interactive seekable Waveform bar.",
    variant: "Media",
    tags: ["audio-player","waveform","podcast"],
    width: 'full',
    component: PodcastEpisodePlayer,
    code: PodcastEpisodePlayerCode,
  },
  {
    id: 'media-course-playlist',
    number: 109,
    title: "Course Module Media Player",
    description: "Universal MediaPlayer combining video lessons and audio recaps with course progress.",
    variant: "Interactive",
    tags: ["media-player","playlist","progress"],
    width: 'full',
    component: CourseMediaPlaylist,
    code: CourseMediaPlaylistCode,
  },
  {
    id: 'media-video-library',
    number: 110,
    title: "Filterable Video Library Grid",
    description: "Responsive shelf of VideoThumbnail cards paired with a SegmentedControl category filter.",
    variant: "Grid",
    tags: ["video-thumbnail","segmented-control","library"],
    width: 'full',
    component: VideoLibraryShelf,
    code: VideoLibraryShelfCode,
  },
];
