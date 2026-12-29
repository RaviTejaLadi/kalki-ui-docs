import { Avatar, AvatarFallback, AvatarImage } from 'kalki-ui';
import { sampleDog1 } from '@/assets/samples';
import { docsData } from '@/types/docsData';

const pic = sampleDog1;

export const docs: docsData[] = [
  {
    level: 'basic',
    title: 'Basic User Avatar',
    desc: 'Display a profile image with automatic monogram fallback when the image fails or is loading.',
    code: `import { Avatar, AvatarImage, AvatarFallback } from "kalki-ui";\n\n<Avatar>\n  <AvatarImage src="/avatar.jpg" alt="Profile" />\n  <AvatarFallback>SC</AvatarFallback>\n</Avatar>`,
    snippet: (
      <Avatar>
        <AvatarImage src={pic} alt="Avatar" />
        <AvatarFallback>SC</AvatarFallback>
      </Avatar>
    ),
  },
  {
    level: 'medium',
    title: 'Fallback Initials & Sizes Row',
    desc: 'Render crisp monogram fallbacks across team member directories when photos are unavailable.',
    code: `<div className="flex items-center gap-3">\n  <Avatar className="h-8 w-8"><AvatarFallback>AL</AvatarFallback></Avatar>\n  <Avatar className="h-10 w-10"><AvatarFallback>RT</AvatarFallback></Avatar>\n  <Avatar className="h-12 w-12"><AvatarFallback>MK</AvatarFallback></Avatar>\n</div>`,
    snippet: (
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8"><AvatarFallback>AL</AvatarFallback></Avatar>
        <Avatar className="h-10 w-10"><AvatarFallback>RT</AvatarFallback></Avatar>
        <Avatar className="h-12 w-12"><AvatarFallback>MK</AvatarFallback></Avatar>
      </div>
    ),
  },
  {
    level: 'advanced',
    title: 'Overlapping Collaborator Avatar Stack',
    desc: 'Stack avatars tightly with ring borders and a trailing overflow count pill for shared documents.',
    code: `<div className="flex items-center -space-x-2">\n  {members.map((m) => (\n    <Avatar key={m.id} className="h-9 w-9 ring-2 ring-background">\n      <AvatarImage src={m.photo} alt={m.name} />\n      <AvatarFallback>{m.initials}</AvatarFallback>\n    </Avatar>\n  ))}\n  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-[11px] font-semibold ring-2 ring-background">+4</span>\n</div>`,
    snippet: (
      <div className="flex items-center -space-x-2">
        <Avatar className="h-9 w-9 ring-2 ring-background"><AvatarImage src={pic} alt="Ada" /><AvatarFallback>AL</AvatarFallback></Avatar>
        <Avatar className="h-9 w-9 ring-2 ring-background"><AvatarFallback>RT</AvatarFallback></Avatar>
        <Avatar className="h-9 w-9 ring-2 ring-background"><AvatarFallback>MK</AvatarFallback></Avatar>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted text-[11px] font-semibold text-foreground ring-2 ring-background">+4</span>
      </div>
    ),
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['src', 'string', 'null', 'Defines the image to display.'],
  ['alt', 'string', 'avatar', 'It specifies an alternate text for an image, if the image cannot be displayed.'],
  ['width', 'string', '50px', 'width of avatar.'],
  ['height', 'string', '50px', 'height of avatar.'],
  ['fluid', 'bool', 'null', 'if used object-fit will be contain or cover.'],
  ['curvedBorder', 'bool', 'null', 'for curved borders'],
  ['circle', 'bool', 'null', 'for circular avatar'],
];

export const componentHierarchyCode = `
  <Avatar>
    <AvatarImage  />
    <AvatarFallback>
    
    </AvatarFallback>
  </Avatar>
`;
