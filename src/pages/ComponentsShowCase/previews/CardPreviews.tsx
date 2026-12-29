import { Card, CardDescription, CardContent, CardHeader, CardFooter, CardTitle } from 'kalki-ui';
import { Box, Calculator, Disc3 } from 'lucide-react';
import { sampleDog2 } from '@/assets/samples';

export const CardPreviews = {
  basic: (
    <Card className="w-full max-w-[18rem]">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <img src={sampleDog2} alt="Profile" className="h-9 w-9 shrink-0 rounded-full object-cover" />
          <div className="min-w-0">
            <CardTitle className="text-sm">John Doe</CardTitle>
            <CardDescription className="text-xs">Software Engineer</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-3 text-xs leading-relaxed">
        <p className="text-muted-foreground">
          Building accessible user interfaces with React and TypeScript.
        </p>
      </CardContent>
      <CardFooter className="flex w-full items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs text-muted-foreground">
        <span>San Francisco, CA</span>
        <div className="flex gap-1.5 opacity-80">
          <Box className="size-3.5" aria-hidden="true" />
          <Calculator className="size-3.5" aria-hidden="true" />
          <Disc3 className="size-3.5" aria-hidden="true" />
        </div>
      </CardFooter>
    </Card>
  ),
};
