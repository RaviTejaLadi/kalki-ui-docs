import React, { useState } from 'react';
import {
  AudioPlayer,
  CameraCapture,
  FilePreview,
  ImageCropper,
  ImageEditor,
  ImageZoom,
  Lightbox,
  MediaPlayer,
  PDFViewer,
  ScreenCapture,
  UploadPreview,
  Video,
  VideoPlayer,
  VideoThumbnail,
  Waveform,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const IMG_A = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80';
const IMG_B = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80';
const IMG_C = 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80';
const SAMPLE_VIDEO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const SAMPLE_AUDIO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3';

const LightboxPlayground: React.FC = () => {
  const [opened, setOpened] = useState(false);
  const code = `<Lightbox opened={${opened}} onClose={() => setOpened(false)} items={items} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="flex flex-col items-center gap-3">
          <div className="grid grid-cols-3 gap-2">
            {[IMG_A, IMG_B, IMG_C].map((src, i) => (
              <button key={src} type="button" onClick={() => setOpened(true)} className="overflow-hidden rounded-lg border border-border">
                <img src={src} alt={`Sample ${i + 1}`} className="h-16 w-24 object-cover" />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setOpened(true)} className="rounded-lg bg-foreground px-3.5 py-1.5 text-xs font-medium text-background">
            Open Lightbox
          </button>
          <Lightbox opened={opened} onClose={() => setOpened(false)} items={[{ src: IMG_A, alt: 'Valley', caption: 'Golden hour' }, { src: IMG_B, alt: 'Forest', caption: 'Morning haze' }, { src: IMG_C, alt: 'Mist', caption: 'Summit ridge' }]} />
        </div>
      }
      controls={<CheckboxGrid options={[{ label: 'Opened', checked: opened, onChange: setOpened }]} />}
      code={code}
    />
  );
};

const WaveformPlayground: React.FC = () => {
  const [progress, setProgress] = useState(0.38);
  const [height, setHeight] = useState<'40' | '64' | '88'>('64');
  const code = `<Waveform progress={${progress.toFixed(2)}} height={${height}} onSeek={setProgress} />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-md space-y-2"><Waveform progress={progress} onSeek={setProgress} height={Number(height)} /><p className="text-center font-mono text-xs text-muted-foreground">{Math.round(progress * 100)}%</p></div>}
      controls={<OptionGroup label="Height (px)" options={['40', '64', '88'] as const} value={height} onChange={setHeight} />}
      code={code}
    />
  );
};

const PdfViewerPlayground: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const code = `<PDFViewer src="/quarterly-summary.pdf" title="Quarterly Summary.pdf" height={480} withToolbar />`;
  return (
    <PlaygroundShell
      preview={
        loaded ? (
          <div className="w-full max-w-lg">
            <PDFViewer
              src="data:text/html;charset=utf-8,<body style='font-family:system-ui;padding:24px'><h3>PDF Preview Frame</h3><p>Pass any PDF URL or blob URI to render natively.</p></body>"
              title="Quarterly Summary.pdf"
              height={220}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center shadow-sm">
            <p className="text-xs font-semibold text-foreground">Quarterly Summary.pdf</p>
            <button type="button" onClick={() => setLoaded(true)} className="rounded-lg bg-foreground px-3.5 py-1.5 text-xs font-medium text-background">
              Load Inline Preview Frame
            </button>
          </div>
        )
      }
      controls={<CheckboxGrid options={[{ label: 'Load Frame', checked: loaded, onChange: setLoaded }]} />}
      code={code}
    />
  );
};

export const mediaSpecs: Record<string, DedicatedSpec> = {
  'image-zoom': {
    name: 'ImageZoom', title: 'ImageZoom', entry: 'image-zoom', description: 'Hover lens and click-to-zoom inspection surface for high-resolution images.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><ImageZoom src={IMG_A} alt="Zoomable landscape" /></div>} controls={<p className="text-xs text-muted-foreground">Hover or use zoom controls to inspect details.</p>} code={`<ImageZoom src="/photo.jpg" alt="Landscape" mode="both" />`} />,
    docs: [
      { level: 'basic', title: 'Basic Lens Preview', desc: 'Inspect image textures smoothly on hover.', snippet: <div className="w-full max-w-xs"><ImageZoom src={IMG_B} alt="Forest canopy lens preview" mode="lens" lensZoom={2.5} /></div>, code: `import { ImageZoom } from 'kalki-ui/image-zoom';\n\n<ImageZoom src="/forest.jpg" alt="Forest canopy" mode="lens" lensZoom={2.5} />` },
      { level: 'medium', title: 'Product Detail E-Commerce Zoom', desc: 'Enable both hover lens and click-to-zoom fullscreen inspection.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3"><ImageZoom src={IMG_A} alt="Product photography" mode="both" /></div>, code: `<ImageZoom src={product.photo} alt={product.title} mode="both" />` },
      { level: 'advanced', title: 'High-DPI Design Spec Inspection', desc: 'Embed ImageZoom beside metadata tags inside a QA review card.', snippet: <div className="grid w-full max-w-md gap-3 rounded-xl border border-border bg-card p-3 sm:grid-cols-[1.4fr_1fr]"><ImageZoom src={IMG_C} alt="UI capture" mode="lens" lensZoom={3} /><div className="text-xs"><p className="font-semibold">Frame 04 · 2x</p><p className="mt-1 text-[11px] text-muted-foreground">Hover over the capture to verify subpixel border alignment.</p></div></div>, code: `<ImageZoom src={specUrl} alt="UI capture" mode="lens" lensZoom={3} />` },
    ],
  },
  'image-cropper': {
    name: 'ImageCropper', title: 'ImageCropper', entry: 'image-cropper', description: 'Interactive aspect-ratio image cropper with drag positioning and preset ratios.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><ImageCropper src={IMG_A} /></div>} controls={<p className="text-xs text-muted-foreground">Drag crop handles or switch aspect presets.</p>} code={`<ImageCropper src="/photo.jpg" onCrop={handleCrop} />`} />,
    docs: [
      { level: 'basic', title: 'Square Avatar Crop', desc: 'Lock the crop frame to 1:1 for profile uploads.', snippet: <div className="w-full max-w-sm"><ImageCropper src={IMG_C} defaultAspectRatio="1:1" /></div>, code: `import { ImageCropper } from 'kalki-ui/image-cropper';\n\n<ImageCropper src="/avatar.jpg" defaultAspectRatio="1:1" onCrop={saveAvatar} />` },
      { level: 'medium', title: 'Widescreen Banner Framing', desc: 'Preselect 16:9 ratio for blog covers and hero headers.', snippet: <div className="w-full max-w-sm"><ImageCropper src={IMG_A} defaultAspectRatio="16:9" /></div>, code: `<ImageCropper src="/cover.jpg" defaultAspectRatio="16:9" onCrop={saveBanner} />` },
      { level: 'advanced', title: 'CMS Upload Crop & Export Pipeline', desc: 'Capture cropped PNG Blob & dimensions ready for direct multipart upload.', snippet: <div className="w-full max-w-md rounded-xl border border-border bg-card p-3"><ImageCropper src={IMG_B} defaultAspectRatio="4:3" /></div>, code: `<ImageCropper\n  src={objectUrl}\n  defaultAspectRatio="4:3"\n  onCrop={({ blob, width, height }) => uploadAsset(blob, { width, height })}\n/>` },
    ],
  },
  'image-editor': {
    name: 'ImageEditor', title: 'ImageEditor', entry: 'image-editor', description: 'Basic client-side image editor with brightness, contrast, rotation, and filter presets.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><ImageEditor src={IMG_B} /></div>} controls={<p className="text-xs text-muted-foreground">Adjust sliders or click filter presets inline.</p>} code={`<ImageEditor src="/photo.jpg" onExport={handleExport} />`} />,
    docs: [
      { level: 'basic', title: 'Inline Photo Adjustments', desc: 'Offer brightness, contrast, saturation, blur, and transform presets.', snippet: <div className="w-full max-w-md"><ImageEditor src={IMG_A} /></div>, code: `import { ImageEditor } from 'kalki-ui/image-editor';\n\n<ImageEditor src="/photo.jpg" />` },
      { level: 'medium', title: 'Preset-Initialized Monochrome Studio', desc: 'Seed `defaultState` for instant editorial grayscale or sepia workflows.', snippet: <div className="w-full max-w-md"><ImageEditor src={IMG_C} defaultState={{ preset: 'grayscale', contrast: 120 }} /></div>, code: `<ImageEditor src="/photo.jpg" defaultState={{ preset: 'grayscale', contrast: 120 }} />` },
      { level: 'advanced', title: 'Direct Client-Side PNG Export Flow', desc: 'Trigger browser downloads or capture Blobs cleanly via `onExport`.', snippet: <div className="w-full max-w-md"><ImageEditor src={IMG_B} exportFileName="studio-export.png" downloadOnExport /></div>, code: `<ImageEditor\n  src={assetUrl}\n  exportFileName="studio-export.png"\n  downloadOnExport\n  onExport={({ blob, dataUrl }) => saveRevision(blob, dataUrl)}\n/>` },
    ],
  },
  video: {
    name: 'Video', title: 'Video', entry: 'video', description: 'Responsive native HTML5 video wrapper with aspect ratio presets and fallback state.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><Video src={SAMPLE_VIDEO} controls playsInline /></div>} controls={<p className="text-xs text-muted-foreground">Native HTML5 controls with macOS radius tokens.</p>} code={`<Video src="/clip.mp4" controls playsInline aspectRatio="16/9" />`} />,
    docs: [
      { level: 'basic', title: 'Native Controls Wrapper', desc: 'Drop-in responsive video element with rounded corners.', snippet: <div className="w-full max-w-sm"><Video src={SAMPLE_VIDEO} controls playsInline /></div>, code: `import { Video } from 'kalki-ui/video';\n\n<Video src="/clip.mp4" controls playsInline />` },
      { level: 'medium', title: 'Zero-CLS Poster Frame', desc: 'Reserve 16:9 aspect ratio with a poster image before playback.', snippet: <div className="w-full max-w-sm"><Video src={SAMPLE_VIDEO} poster={IMG_A} controls playsInline aspectRatio="16/9" /></div>, code: `<Video src="/clip.mp4" poster="/poster.jpg" controls playsInline aspectRatio="16/9" />` },
      { level: 'advanced', title: 'Ambient Muted Background Loop', desc: 'Configure autoplay, loop, and muted flags for subtle landing feature cards.', snippet: <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border"><Video src={SAMPLE_VIDEO} poster={IMG_B} muted loop playsInline controls={false} aspectRatio="16/9" /></div>, code: `<Video src="/loop.mp4" poster="/poster.jpg" autoPlay muted loop playsInline aspectRatio="16/9" />` },
    ],
  },
  'video-player': {
    name: 'VideoPlayer', title: 'VideoPlayer', entry: 'video-player', description: 'Custom macOS glass video player with scrubbing, playback rates, volume, and fullscreen.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><VideoPlayer src={SAMPLE_VIDEO} title="Blooming Flower (CC0)" /></div>} controls={<p className="text-xs text-muted-foreground">Custom keyboard-friendly playback bar.</p>} code={`<VideoPlayer src="/clip.mp4" title="Demo Video" />`} />,
    docs: [
      { level: 'basic', title: 'Standard Glass Player', desc: 'Custom keyboard-accessible playback chrome with Space/M/F shortcuts.', snippet: <div className="w-full max-w-sm"><VideoPlayer src={SAMPLE_VIDEO} title="Quick Demo" /></div>, code: `import { VideoPlayer } from 'kalki-ui/video-player';\n\n<VideoPlayer src="/demo.mp4" title="Quick Demo" />` },
      { level: 'medium', title: 'Pinned Controls & Speed Menu', desc: 'Keep controls visible for educational tutorials with speed presets.', snippet: <div className="w-full max-w-sm"><VideoPlayer src={SAMPLE_VIDEO} title="Course Lesson 04" controlsAlwaysVisible playbackRates={[0.5, 1, 1.5, 2]} /></div>, code: `<VideoPlayer src="/lesson.mp4" title="Course Lesson 04" controlsAlwaysVisible playbackRates={[0.5, 1, 1.5, 2]} />` },
      { level: 'advanced', title: 'Branded Walkthrough with Poster', desc: 'Embed inside course or release-note pages with poster artwork and analytics hooks.', snippet: <div className="w-full max-w-md rounded-xl border border-border bg-card p-2"><VideoPlayer src={SAMPLE_VIDEO} poster={IMG_A} title="v3.3 Release Walkthrough" /></div>, code: `<VideoPlayer src={videoUrl} poster={posterUrl} title="v3.3 Release Walkthrough" />` },
    ],
  },
  'audio-player': {
    name: 'AudioPlayer', title: 'AudioPlayer', entry: 'audio-player', description: 'Sleek macOS audio player with artwork slot, scrub bar, speed controls, and download button.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><AudioPlayer src={SAMPLE_AUDIO} title="Sample Audio Clip" artist="MDN CC0" /></div>} controls={<p className="text-xs text-muted-foreground">Supports album art, duration, and playback rate.</p>} code={`<AudioPlayer src="/audio.mp3" title="Track" artist="Artist" />`} />,
    docs: [
      { level: 'basic', title: 'Compact Voice Note Player', desc: 'Minimal playback bar for messages or voice memos.', snippet: <div className="w-full max-w-sm"><AudioPlayer src={SAMPLE_AUDIO} title="Standup Note" /></div>, code: `import { AudioPlayer } from 'kalki-ui/audio-player';\n\n<AudioPlayer src="/note.mp3" title="Standup Note" />` },
      { level: 'medium', title: 'Podcast Episode with Cover Art', desc: 'Display episode artwork, artist line, and playback speed selector.', snippet: <div className="w-full max-w-sm"><AudioPlayer src={SAMPLE_AUDIO} title="Release Notes #12" artist="Kalki UI Team" artwork={IMG_B} /></div>, code: `<AudioPlayer src="/ep12.mp3" title="Release Notes #12" artist="Kalki UI Team" artwork="/cover.jpg" />` },
      { level: 'advanced', title: 'Music Track Card in Dashboard', desc: 'Frame AudioPlayer cleanly inside a listening widget with metadata badges.', snippet: <div className="w-full max-w-md rounded-xl border border-border bg-card p-3"><AudioPlayer src={SAMPLE_AUDIO} title="Ambient Session 07" artist="Studio Archive" artwork={IMG_C} /></div>, code: `<AudioPlayer src={track.url} title={track.title} artist={track.artist} artwork={track.cover} />` },
    ],
  },
  'media-player': {
    name: 'MediaPlayer', title: 'MediaPlayer', entry: 'media-player', description: 'Universal playlist player seamlessly switching between audio and video items.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><MediaPlayer items={[{ id: '1', type: 'video', src: SAMPLE_VIDEO, title: 'Flower Timelapse' }, { id: '2', type: 'audio', src: SAMPLE_AUDIO, title: 'Ambient Clip' }]} /></div>} controls={<p className="text-xs text-muted-foreground">Switch queue items directly inside the player.</p>} code={`<MediaPlayer items={playlist} />`} />,
    docs: [
      { level: 'basic', title: 'Two-Item Video Queue', desc: 'Play multiple video clips seamlessly from one player.', snippet: <div className="w-full max-w-sm"><MediaPlayer items={[{ id: 'v1', type: 'video', src: SAMPLE_VIDEO, title: 'Clip 1' }, { id: 'v2', type: 'video', src: SAMPLE_VIDEO, title: 'Clip 2' }]} /></div>, code: `import { MediaPlayer } from 'kalki-ui/media-player';\n\n<MediaPlayer items={clips} />` },
      { level: 'medium', title: 'Mixed Audio & Video Playlist', desc: 'Combine video chapters and audio commentary in one unified queue.', snippet: <div className="w-full max-w-sm"><MediaPlayer items={[{ id: 'v1', type: 'video', src: SAMPLE_VIDEO, title: 'Intro Clip', poster: IMG_C }, { id: 'a1', type: 'audio', src: SAMPLE_AUDIO, title: 'Audio Commentary' }]} /></div>, code: `<MediaPlayer items={[{ id: 'v1', type: 'video', src: '/intro.mp4', title: 'Intro' }, { id: 'a1', type: 'audio', src: '/note.mp3', title: 'Commentary' }]} />` },
      { level: 'advanced', title: 'Course Lesson Module Player', desc: 'Pair structured chapters with poster artwork for LMS platforms.', snippet: <div className="w-full max-w-md rounded-xl border border-border bg-card p-2"><MediaPlayer items={[{ id: '1', type: 'video', src: SAMPLE_VIDEO, title: '01 · Tokens', poster: IMG_A }, { id: '2', type: 'audio', src: SAMPLE_AUDIO, title: '02 · Recap' }]} /></div>, code: `<MediaPlayer items={courseModules} />` },
    ],
  },
  'video-thumbnail': {
    name: 'VideoThumbnail', title: 'VideoThumbnail', entry: 'video-thumbnail', description: 'Interactive video card preview with duration badge and centered play affordance.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-xs"><VideoThumbnail poster={IMG_C} title="Design System Walkthrough" subtitle="12m ago · 4K HDR" duration={254} /></div>} controls={<p className="text-xs text-muted-foreground">Formats numeric duration seconds automatically.</p>} code={`<VideoThumbnail poster="/thumb.jpg" title="Walkthrough" duration={254} />`} />,
    docs: [
      { level: 'basic', title: 'Simple Preview Card', desc: 'Display duration pill and crisp centered play button.', snippet: <div className="w-full max-w-xs"><VideoThumbnail poster={IMG_A} title="Getting Started" duration="4:12" /></div>, code: `import { VideoThumbnail } from 'kalki-ui/video-thumbnail';\n\n<VideoThumbnail poster="/thumb.jpg" title="Getting Started" duration="4:12" />` },
      { level: 'medium', title: 'Auto-Formatted Seconds Metadata', desc: 'Pass raw integer seconds and rich subtitle metadata.', snippet: <div className="w-full max-w-xs"><VideoThumbnail poster={IMG_B} title="Component Architecture" subtitle="2.4k views · Yesterday" duration={745} /></div>, code: `<VideoThumbnail poster="/thumb.jpg" title="Architecture" subtitle="2.4k views" duration={745} />` },
      { level: 'advanced', title: 'Two-Column Video Library Grid', desc: 'Arrange clickable video cards inside responsive grids.', snippet: <div className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2"><VideoThumbnail poster={IMG_A} title="Part 1 · Setup" duration={190} /><VideoThumbnail poster={IMG_C} title="Part 2 · Themes" duration={312} /></div>, code: `<div className="grid grid-cols-2 gap-3">{videos.map((v) => <VideoThumbnail key={v.id} {...v} onClick={() => openPlayer(v)} />)}</div>` },
    ],
  },
  'file-preview': {
    name: 'FilePreview', title: 'FilePreview', entry: 'file-preview', description: 'Automatic MIME/extension preview card rendering image, video, audio, or PDF inline.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-sm"><FilePreview src={IMG_A} name="mountain-cover.jpg" mimeType="image/jpeg" sizeLabel="1.4 MB" /></div>} controls={<p className="text-xs text-muted-foreground">Includes open-in-new-tab and download actions.</p>} code={`<FilePreview src="/cover.jpg" name="cover.jpg" mimeType="image/jpeg" sizeLabel="1.4 MB" />`} />,
    docs: [
      { level: 'basic', title: 'Image Attachment Preview', desc: 'Automatically renders inline image thumbnails when MIME starts with `image/`.', snippet: <div className="w-full max-w-xs"><FilePreview src={IMG_B} name="forest.jpg" mimeType="image/jpeg" sizeLabel="920 KB" /></div>, code: `import { FilePreview } from 'kalki-ui/file-preview';\n\n<FilePreview src="/forest.jpg" name="forest.jpg" mimeType="image/jpeg" sizeLabel="920 KB" />` },
      { level: 'medium', title: 'Archive / Binary Fallback Card', desc: 'Displays crisp icon metadata when inline preview is unsupported.', snippet: <div className="w-full max-w-xs"><FilePreview src="/archive.zip" name="release.zip" sizeLabel="18.2 MB" /></div>, code: `<FilePreview src="/archive.zip" name="release.zip" sizeLabel="18.2 MB" />` },
      { level: 'advanced', title: 'Multi-Type Ticket Attachments List', desc: 'Render heterogeneous attachments uniformly inside support or PR threads.', snippet: <div className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2"><FilePreview src={IMG_A} name="bug.png" mimeType="image/png" sizeLabel="340 KB" /><FilePreview src="/logs.txt" name="trace.log" sizeLabel="48 KB" /></div>, code: `{attachments.map((file) => <FilePreview key={file.id} {...file} />)}` },
    ],
  },
  'pdf-viewer': {
    name: 'PDFViewer', title: 'PDFViewer', entry: 'pdf-viewer', description: 'Accessible native scrollable PDF iframe viewer with open and download toolbar.',
    playground: <PdfViewerPlayground />,
    docs: [
      { level: 'basic', title: 'Inline Document Frame', desc: 'Pass any PDF URL or Blob URI with built-in open and download toolbar.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-5 text-center text-xs"><p className="font-semibold">Design-Tokens-Spec.pdf</p><p className="mt-1 text-[11px] text-muted-foreground">Use the playground above to load an inline preview frame.</p></div>, code: `import { PDFViewer } from 'kalki-ui/pdf-viewer';\n\n<PDFViewer src="/tokens.pdf" title="Design-Tokens-Spec.pdf" height={480} />` },
      { level: 'medium', title: 'Contract Review Viewer with Toolbar', desc: 'Reserve consistent document viewport height inside split review panes.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-muted/25 p-4 text-xs text-muted-foreground">Pass <code className="docs-inline-code">withToolbar</code> to give users direct Open and Download buttons above the native PDF renderer.</div>, code: `<PDFViewer src={contractUrl} title="MSA-2026.pdf" height={560} withToolbar />` },
      { level: 'advanced', title: 'Lazy-Loaded Invoice Drawer', desc: 'Mount PDFViewer only after the user clicks View PDF to avoid eager iframe loading.', snippet: <div className="flex w-full max-w-sm items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-xs"><span className="font-medium">INV-2026-09.pdf</span><span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Click to mount</span></div>, code: `{showPdf && <PDFViewer src={invoiceBlobUrl} title="INV-2026-09.pdf" height={520} withToolbar />}` },
    ],
  },
  lightbox: {
    name: 'Lightbox', title: 'Lightbox', entry: 'lightbox', description: 'Fullscreen media viewer powered by native <dialog> with keyboard navigation.',
    playground: <LightboxPlayground />,
    docs: [
      { level: 'basic', title: 'Single Photo Viewer', desc: 'Open any hero photo fullscreen inside a native modal dialog.', snippet: <img src={IMG_A} alt="Mountain preview" className="h-24 w-40 rounded-lg border border-border object-cover" />, code: `import { Lightbox } from 'kalki-ui/lightbox';\n\n<Lightbox opened={open} onClose={() => setOpen(false)} items={[{ src: '/photo.jpg', alt: 'Mountain' }]} />` },
      { level: 'medium', title: 'Multi-Image Strip with Index Jump', desc: 'Track clicked thumbnail index to open directly on the chosen slide.', snippet: <div className="grid grid-cols-3 gap-2">{[IMG_A, IMG_B, IMG_C].map((src, i) => <img key={src} src={src} alt={`Frame ${i + 1}`} className="h-16 w-24 rounded-lg border border-border object-cover" />)}</div>, code: `<Lightbox opened={activeIdx !== null} index={activeIdx ?? 0} onIndexChange={setActiveIdx} onClose={() => setActiveIdx(null)} items={items} />` },
      { level: 'advanced', title: 'Captioned Portfolio Lightbox Browser', desc: 'Supply alt text and captions for ArrowLeft/ArrowRight keyboard browsing.', snippet: <div className="rounded-xl border border-dashed border-border bg-muted/25 p-4 text-center text-xs text-muted-foreground">Use the playground toggle above to inspect fullscreen native &lt;dialog&gt; keyboard navigation and captions.</div>, code: `<Lightbox opened={open} onClose={close} items={[{ src, alt, caption }]} />` },
    ],
  },
  'upload-preview': {
    name: 'UploadPreview', title: 'UploadPreview', entry: 'upload-preview', description: 'Drag-and-drop upload zone with image thumbnails, progress bars, and ObjectURL cleanup.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-md"><UploadPreview hint="Drop PNG, JPG, PDF, or video files" /></div>} controls={<p className="text-xs text-muted-foreground">Automatic URL.revokeObjectURL cleanup on remove/unmount.</p>} code={`<UploadPreview onFilesChange={setFiles} accept="image/*,.pdf" />`} />,
    docs: [
      { level: 'basic', title: 'General Drag-and-Drop Zone', desc: 'Accept mixed documents and media with live thumbnail previews.', snippet: <div className="w-full max-w-sm"><UploadPreview hint="Drop files here or click to browse" /></div>, code: `import { UploadPreview } from 'kalki-ui/upload-preview';\n\n<UploadPreview onFilesChange={setFiles} />` },
      { level: 'medium', title: 'Image-Only Multi-Upload Filter', desc: 'Enforce PNG/JPG/WebP validation with clear helper copy.', snippet: <div className="w-full max-w-sm"><UploadPreview accept="image/png,image/jpeg,image/webp" multiple hint="PNG, JPG, or WebP up to 10 MB" /></div>, code: `<UploadPreview accept="image/png,image/jpeg,image/webp" multiple hint="PNG, JPG, or WebP up to 10 MB" />` },
      { level: 'advanced', title: 'KYB Document Submission Card', desc: 'Embed UploadPreview inside onboarding verification forms with state sync.', snippet: <div className="w-full max-w-md rounded-xl border border-border bg-card p-4"><p className="mb-2 text-xs font-semibold">Upload Verification Documents</p><UploadPreview accept=".pdf,image/*" multiple hint="Business license & ID (PDF/PNG)" /></div>, code: `<UploadPreview accept=".pdf,image/*" multiple onFilesChange={(files) => form.setFieldValue('docs', files)} />` },
    ],
  },
  waveform: {
    name: 'Waveform', title: 'Waveform', entry: 'waveform', description: 'Interactive SVG audio waveform with click/keyboard scrub and Web Audio peak decoding.',
    playground: <WaveformPlayground />,
    docs: [
      { level: 'basic', title: 'Normalized Peaks Array', desc: 'Pass `[0..1]` amplitude values for instant zero-fetch rendering.', snippet: <div className="w-full max-w-sm"><Waveform peaks={[0.2, 0.5, 0.9, 0.6, 0.4, 0.8, 0.5, 0.3]} progress={0.5} /></div>, code: `import { Waveform } from 'kalki-ui/waveform';\n\n<Waveform peaks={[0.2, 0.5, 0.9, 0.6, 0.4, 0.8, 0.5, 0.3]} progress={0.5} />` },
      { level: 'medium', title: 'Voice Message Playback Scrubber', desc: 'Combine compact height with live seek callbacks.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3"><Waveform peaks={[0.3, 0.7, 0.4, 0.95, 0.6, 0.25, 0.8, 0.55, 0.45, 0.7, 0.35]} height={40} progress={0.62} /></div>, code: `<Waveform peaks={peaks} height={40} progress={ratio} onSeek={seekAudio} />` },
      { level: 'advanced', title: 'Web Audio Decoded Podcast Timeline', desc: 'Pass `audioUrl` to decode authentic track peaks directly in the browser.', snippet: <div className="w-full max-w-md rounded-xl border border-border bg-card p-4"><p className="mb-2 text-xs font-semibold">Track Timeline</p><Waveform height={56} progress={0.35} /></div>, code: `<Waveform audioUrl="/episode.mp3" height={56} progress={progress} onSeek={handleSeek} />` },
    ],
  },
  'camera-capture': {
    name: 'CameraCapture', title: 'CameraCapture', entry: 'camera-capture', description: 'Live getUserMedia camera preview with PNG snapshot capture and track cleanup.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-sm"><CameraCapture /></div>} controls={<p className="text-xs text-muted-foreground">Gracefully reports unsupported or denied permissions.</p>} code={`<CameraCapture onCapture={(dataUrl) => setPhoto(dataUrl)} />`} />,
    docs: [
      { level: 'basic', title: 'Quick Snapshot Input', desc: 'Handles camera permission prompts and stream cleanup automatically.', snippet: <div className="w-full max-w-sm"><CameraCapture /></div>, code: `import { CameraCapture } from 'kalki-ui/camera-capture';\n\n<CameraCapture onCapture={(dataUrl) => setPhoto(dataUrl)} />` },
      { level: 'medium', title: 'Profile Avatar Camera Capture', desc: 'Capture a PNG data URL straight into an avatar crop or upload step.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3"><CameraCapture /></div>, code: `<CameraCapture onCapture={(dataUrl) => setAvatarPreview(dataUrl)} />` },
      { level: 'advanced', title: 'Identity Verification Check-In Panel', desc: 'Embed CameraCapture inside onboarding with privacy explanation copy.', snippet: <div className="w-full max-w-sm space-y-2 rounded-xl border border-border bg-card p-4"><p className="text-xs font-semibold">Take a quick verification photo</p><CameraCapture /></div>, code: `<CameraCapture onCapture={uploadVerificationSelfie} />` },
    ],
  },
  'screen-capture': {
    name: 'ScreenCapture', title: 'ScreenCapture', entry: 'screen-capture', description: 'Screen recorder using getDisplayMedia and MediaRecorder with timer and cleanup.',
    playground: <PlaygroundShell preview={<div className="w-full max-w-sm"><ScreenCapture /></div>} controls={<p className="text-xs text-muted-foreground">Automatically stops tracks and revokes ObjectURLs on cleanup.</p>} code={`<ScreenCapture onRecordingComplete={(blob, url) => save(blob)} />`} />,
    docs: [
      { level: 'basic', title: 'One-Click Screen Recorder', desc: 'Captures display streams into playable WebM clips.', snippet: <div className="w-full max-w-sm"><ScreenCapture /></div>, code: `import { ScreenCapture } from 'kalki-ui/screen-capture';\n\n<ScreenCapture onRecordingComplete={(blob) => save(blob)} />` },
      { level: 'medium', title: 'QA Bug Report Video Attachment', desc: 'Capture reproduction clips directly inside an issue reporter.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3"><ScreenCapture /></div>, code: `<ScreenCapture onRecordingComplete={(blob, url) => { setClip(blob); setPreviewUrl(url); }} />` },
      { level: 'advanced', title: 'Async Feedback Widget Integration', desc: 'Stream recorded blobs directly into presigned cloud upload endpoints.', snippet: <div className="w-full max-w-sm space-y-2 rounded-xl border border-border bg-card p-4"><p className="text-xs font-semibold">Record Loom-style Walkthrough</p><ScreenCapture /></div>, code: `<ScreenCapture onRecordingComplete={async (blob) => uploadToStorage(blob)} />` },
    ],
  },
};
