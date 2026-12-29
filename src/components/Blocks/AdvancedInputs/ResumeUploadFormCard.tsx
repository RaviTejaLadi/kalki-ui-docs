import { Badge, Button, FileInput } from 'kalki-ui';

export default function ResumeUploadFormCard() {
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Frontend Engineer Role</h3>
        <Badge variant="primary" pill size="sm">Remote</Badge>
      </div>
      <FileInput label="Resume / CV" description="PDF or DOCX up to 5 MB" accept=".pdf,.docx" clearable />
      <FileInput label="Portfolio (optional)" accept=".pdf" clearable />
      <Button variant="primary" size="sm" block>Submit Application</Button>
    </div>
  );
}
