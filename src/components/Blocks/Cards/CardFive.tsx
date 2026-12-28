import { useEffect, useRef, useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Tag,
  TagText,
} from 'kalki-ui';
import { CalendarDays, Check, Clock, Mail } from 'lucide-react';

const SKILLS = [
  { label: 'Design Systems', variant: 'primary' as const },
  { label: 'TypeScript', variant: 'info' as const },
  { label: 'Accessibility', variant: 'success' as const },
  { label: 'Motion', variant: 'warning' as const },
];

const CardFive = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('elena.voss@kalki-ui.dev');
    } catch {
      // Clipboard may be restricted in sandboxed preview frames.
    }
    setEmailCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setEmailCopied(false), 1800);
  };

  return (
    <Card className="w-full max-w-[26rem] border-border/85 bg-card shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="relative shrink-0">
            <Avatar size="lg" shape="square">
              <AvatarFallback>EV</AvatarFallback>
            </Avatar>
            <span
              className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-success"
              aria-label="Online"
            />
          </div>
          <div className="min-w-0">
            <CardTitle className="truncate text-md font-semibold text-foreground">
              Elena Voss
            </CardTitle>
            <CardDescription className="truncate text-xs text-muted-foreground">
              Staff Product Engineer
            </CardDescription>
          </div>
        </div>

        <Badge variant="success" pill size="sm">
          Available
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4 pb-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Partnering with design and frontend teams to build cohesive component libraries, keyboard-first workflows, and crisp responsive layouts.
        </p>

        <div className="flex flex-wrap gap-1.5">
          {SKILLS.map((skill) => (
            <Tag key={skill.label} variant={skill.variant} size="xs">
              <TagText>{skill.label}</TagText>
            </Tag>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            CET (UTC+1)
          </span>
          <span className="font-medium text-foreground">Replies &lt; 2h</span>
        </div>
      </CardContent>

      <CardFooter className="grid grid-cols-2 gap-2.5 border-t border-border/75 pt-3.5">
        <Button
          variant="outline"
          size="sm"
          block
          onClick={() => {
            handleCopyEmail().catch(() => undefined);
          }}
        >
          {emailCopied ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email
            </>
          )}
        </Button>

        <Button variant="primary" size="sm" block>
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          Schedule intro
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CardFive;
