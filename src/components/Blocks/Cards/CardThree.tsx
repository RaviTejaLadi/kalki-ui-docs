import { useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardFooter,
} from 'kalki-ui';
import { BadgeCheck, MapPin, MessageSquare, UserCheck, UserPlus } from 'lucide-react';

const CardThree = () => {
  const [following, setFollowing] = useState(false);
  const [pingSent, setPingSent] = useState(false);
  const followerCount = following ? 12841 : 12840;

  return (
    <Card className="w-full max-w-[26rem] overflow-hidden border-border/85 bg-card shadow-sm">
      {/* Subtle cover strip */}
      <div
        aria-hidden="true"
        className="h-20 w-full bg-gradient-to-r from-sky-500/25 via-blue-500/20 to-violet-500/25"
      />

      <CardContent className="relative px-5 pb-4 pt-0">
        <div className="-mt-8 mb-3 flex items-end justify-between gap-3">
          <div className="relative inline-flex">
            <Avatar size="xl" className="ring-4 ring-card">
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <span
              className="absolute -bottom-0.5 -right-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-card text-primary shadow-sm"
              aria-label="Verified creator"
            >
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <Button
            variant={following ? 'outline' : 'primary'}
            size="sm"
            rounded
            aria-pressed={following}
            onClick={() => setFollowing((prev) => !prev)}
          >
            {following ? (
              <>
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                Follow
              </>
            )}
          </Button>
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-bold tracking-[-0.02em] text-foreground">
            Alex Rivera
          </h3>
          <p className="text-xs font-medium text-muted-foreground">@alexrivera · Principal Engineer</p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-foreground">
          Building resilient design systems, crisp developer tooling, and accessible interfaces that feel instant on every screen.
        </p>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Seattle, WA · Joined 2022</span>
        </div>

        {/* Follower Stats Row */}
        <div className="mt-5 grid grid-cols-3 divide-x divide-border/75 rounded-xl border border-border/75 bg-muted/40 py-2.5 text-center">
          <div>
            <p className="font-mono text-sm font-bold tabular-nums text-foreground">48</p>
            <p className="text-[11px] text-muted-foreground">Projects</p>
          </div>
          <div>
            <p className="font-mono text-sm font-bold tabular-nums text-foreground">
              {followerCount.toLocaleString()}
            </p>
            <p className="text-[11px] text-muted-foreground">Followers</p>
          </div>
          <div>
            <p className="font-mono text-sm font-bold tabular-nums text-foreground">312</p>
            <p className="text-[11px] text-muted-foreground">Following</p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2.5 border-t border-border/75 pt-3.5">
        <Button
          variant="outline"
          size="sm"
          block
          onClick={() => setPingSent(true)}
        >
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          {pingSent ? 'Message draft opened' : 'Send message'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CardThree;
