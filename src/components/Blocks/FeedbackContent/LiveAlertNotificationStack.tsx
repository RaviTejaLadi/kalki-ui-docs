import { Notification } from 'kalki-ui';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export default function LiveAlertNotificationStack() {
  return (
    <div className="mx-auto w-full max-w-md space-y-2.5">
      <Notification color="primary" icon={<Info size={16} />} title="Sync Started" message="Updating workspace design tokens." />
      <Notification color="success" icon={<CheckCircle2 size={16} />} title="Published v3.3.0" message="All 200 blocks verified live." />
      <Notification color="danger" icon={<AlertCircle size={16} />} title="Webhook Failed" message="Endpoint returned HTTP 503." />
    </div>
  );
}
