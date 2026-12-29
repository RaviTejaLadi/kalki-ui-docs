import type { BlockEntry } from '@/components/Blocks/blockTypes';
import AttachmentPreviewGrid from '@/components/Blocks/FileCapture/AttachmentPreviewGrid';
import AttachmentPreviewGridCode from '@/components/Blocks/FileCapture/AttachmentPreviewGrid.tsx?raw';
import ArchiveDownloadPanel from '@/components/Blocks/FileCapture/ArchiveDownloadPanel';
import ArchiveDownloadPanelCode from '@/components/Blocks/FileCapture/ArchiveDownloadPanel.tsx?raw';
import ContractPdfWorkbench from '@/components/Blocks/FileCapture/ContractPdfWorkbench';
import ContractPdfWorkbenchCode from '@/components/Blocks/FileCapture/ContractPdfWorkbench.tsx?raw';
import InvoicePdfDrawerCard from '@/components/Blocks/FileCapture/InvoicePdfDrawerCard';
import InvoicePdfDrawerCardCode from '@/components/Blocks/FileCapture/InvoicePdfDrawerCard.tsx?raw';
import AssetDropzoneQueue from '@/components/Blocks/FileCapture/AssetDropzoneQueue';
import AssetDropzoneQueueCode from '@/components/Blocks/FileCapture/AssetDropzoneQueue.tsx?raw';
import KybVerificationUpload from '@/components/Blocks/FileCapture/KybVerificationUpload';
import KybVerificationUploadCode from '@/components/Blocks/FileCapture/KybVerificationUpload.tsx?raw';
import IdentityCameraCard from '@/components/Blocks/FileCapture/IdentityCameraCard';
import IdentityCameraCardCode from '@/components/Blocks/FileCapture/IdentityCameraCard.tsx?raw';
import BugReportRecorder from '@/components/Blocks/FileCapture/BugReportRecorder';
import BugReportRecorderCode from '@/components/Blocks/FileCapture/BugReportRecorder.tsx?raw';
import LightboxPortfolioStrip from '@/components/Blocks/FileCapture/LightboxPortfolioStrip';
import LightboxPortfolioStripCode from '@/components/Blocks/FileCapture/LightboxPortfolioStrip.tsx?raw';
import QuickFileExportRow from '@/components/Blocks/FileCapture/QuickFileExportRow';
import QuickFileExportRowCode from '@/components/Blocks/FileCapture/QuickFileExportRow.tsx?raw';

export const fileCaptureBlocks: BlockEntry[] = [
  {
    id: 'file-attachment-grid',
    number: 111,
    title: "Ticket Attachments Preview Grid",
    description: "Display image and binary FilePreview cards side by side inside issue trackers.",
    variant: "Grid",
    tags: ["file-preview","attachments","grid"],
    width: 'full',
    component: AttachmentPreviewGrid,
    code: AttachmentPreviewGridCode,
  },
  {
    id: 'file-archive-download',
    number: 112,
    title: "Release Asset Export Panel",
    description: "Combine FilePreview with DownloadTrigger and CopyButton checksum rows.",
    variant: "Utility",
    tags: ["file-preview","download-trigger","copy-button"],
    width: 'full',
    component: ArchiveDownloadPanel,
    code: ArchiveDownloadPanelCode,
  },
  {
    id: 'file-contract-pdf',
    number: 113,
    title: "Contract PDF Review Card",
    description: "Lazy-mounted PDFViewer workbench keeping initial page loads instantaneous.",
    variant: "Interactive",
    tags: ["pdf-viewer","contract","download"],
    width: 'full',
    component: ContractPdfWorkbench,
    code: ContractPdfWorkbenchCode,
  },
  {
    id: 'file-invoice-pdf',
    number: 114,
    title: "Statement Summary & PDF Action",
    description: "Billing statement header pairing quick metadata with an expandable PDF frame.",
    variant: "Document",
    tags: ["pdf-viewer","invoice","billing"],
    width: 'full',
    component: InvoicePdfDrawerCard,
    code: InvoicePdfDrawerCardCode,
  },
  {
    id: 'file-asset-dropzone',
    number: 115,
    title: "Media Upload Queue Dropzone",
    description: "Drag-and-drop UploadPreview paired with aggregate upload progress and file badge.",
    variant: "Form",
    tags: ["upload-preview","dropzone","progress"],
    width: 'full',
    component: AssetDropzoneQueue,
    code: AssetDropzoneQueueCode,
  },
  {
    id: 'file-kyb-upload',
    number: 116,
    title: "Verification Document Intake",
    description: "Onboarding card combining FileInput for single IDs and UploadPreview for bulk docs.",
    variant: "Form",
    tags: ["upload-preview","file-input","onboarding"],
    width: 'full',
    component: KybVerificationUpload,
    code: KybVerificationUploadCode,
  },
  {
    id: 'file-camera-id',
    number: 117,
    title: "Live Camera Capture Panel",
    description: "Webcam snapshot card with privacy status notice and automatic stream cleanup.",
    variant: "Interactive",
    tags: ["camera-capture","media","kyc"],
    width: 'full',
    component: IdentityCameraCard,
    code: IdentityCameraCardCode,
  },
  {
    id: 'file-screen-bug',
    number: 118,
    title: "QA Screen Capture Reporter",
    description: "Record browser walkthrough clips directly inside an issue triage panel.",
    variant: "Interactive",
    tags: ["screen-capture","qa","recording"],
    width: 'full',
    component: BugReportRecorder,
    code: BugReportRecorderCode,
  },
  {
    id: 'file-lightbox-strip',
    number: 119,
    title: "Clickable Lightbox Gallery Strip",
    description: "Three-column photography grid launching a native fullscreen Lightbox on click.",
    variant: "Media",
    tags: ["lightbox","gallery","aspect-ratio"],
    width: 'full',
    component: LightboxPortfolioStrip,
    code: LightboxPortfolioStripCode,
  },
  {
    id: 'file-quick-export',
    number: 120,
    title: "Import / Export Utility Bar",
    description: "Combine FileButton, DownloadTrigger, and a quick before/after CompareSlider preview.",
    variant: "Utility",
    tags: ["file-button","download-trigger","compare-slider"],
    width: 'full',
    component: QuickFileExportRow,
    code: QuickFileExportRowCode,
  },
];
