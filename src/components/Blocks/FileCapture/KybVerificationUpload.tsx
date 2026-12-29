import { Button, FileInput, UploadPreview } from 'kalki-ui';

export default function KybVerificationUpload() {
  return (
    <div className="mx-auto w-full max-w-xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">Business Verification</h3>
      <FileInput label="Certificate of Incorporation" accept=".pdf" clearable />
      <UploadPreview accept=".pdf,image/*" multiple hint="Attach supporting tax or address proofs" />
      <div className="flex justify-end"><Button variant="primary" size="sm">Submit for Review</Button></div>
    </div>
  );
}
