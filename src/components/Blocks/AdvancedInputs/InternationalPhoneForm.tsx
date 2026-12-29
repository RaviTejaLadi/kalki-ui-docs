import { Badge, Button, PhoneInput } from 'kalki-ui';

export default function InternationalPhoneForm() {
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">SMS Security Alerts</h3>
        <Badge variant="info" pill size="sm">Global</Badge>
      </div>
      <PhoneInput label="Mobile number" defaultDialCode="+1" description="Receive instant sign-in alerts on your device." />
      <Button variant="primary" size="sm" block>Send Test SMS</Button>
    </div>
  );
}
