import { docsData } from '@/types/docsData';
import { BasicRightDrawerExample } from '../examples/BasicRightDrawerExample';

export const docs: docsData[] = [
  {
    title: 'Basic Right Drawer',
    desc: 'A floating drawer that smoothly slides from the right side with a fading scrim.',
    code: `
import { useState } from "react";
import { Drawer, Button, DrawerHeader, DrawerTitle, DrawerBody } from "kalki-ui";
export default function BasicRightDrawerExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Right Drawer</Button>
      <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} position="right" width="400px">
        <DrawerHeader closeButton onClose={() => setIsOpen(false)}>
          <DrawerTitle>Right Drawer</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <p>This floating drawer opens from the right side.</p>
        </DrawerBody>
      </Drawer>
    </div>
  );
}
`,
    snippet: <BasicRightDrawerExample />,
  },
  {
    level: 'medium',
    title: 'Mobile Navigation Sheet (Left Edge)',
    desc: 'Slide a compact menu drawer from the left edge with scrim backdrop dismissal.',
    code: `<Drawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} position="left" width="280px">\n  <DrawerHeader closeButton onClose={() => setMenuOpen(false)}>\n    <DrawerTitle>Navigation</DrawerTitle>\n  </DrawerHeader>\n  <DrawerBody>\n    <nav className="grid gap-1 text-sm">...</nav>\n  </DrawerBody>\n</Drawer>`,
    snippet: (
      <div className="w-full max-w-xs rounded-xl border border-border bg-card p-4 text-left shadow-sm">
        <p className="border-b border-border/70 pb-2 text-xs font-semibold">Left Navigation Drawer</p>
        <div className="mt-2 space-y-1 text-xs text-muted-foreground"><p>Overview</p><p>Components</p><p>Blocks</p><p>Ecosystem</p></div>
      </div>
    ),
  },
  {
    level: 'advanced',
    title: 'Filter & Inspector Drawer with Footer Actions',
    desc: 'Dock multi-facet search controls from the right side with sticky Apply/Reset actions.',
    code: `<Drawer isOpen={filtersOpen} onClose={close} position="right" width="380px">\n  <DrawerHeader closeButton onClose={close}><DrawerTitle>Filter Results</DrawerTitle></DrawerHeader>\n  <DrawerBody className="flex flex-col justify-between">\n    <FilterControls />\n    <div className="flex justify-end gap-2 border-t pt-4">\n      <Button variant="outline" onClick={reset}>Reset</Button>\n      <Button variant="primary" onClick={apply}>Apply filters</Button>\n    </div>\n  </DrawerBody>\n</Drawer>`,
    snippet: (
      <div className="w-full max-w-xs rounded-xl border border-border bg-card p-4 text-left shadow-sm">
        <p className="text-xs font-semibold">Filter Inspector</p>
        <p className="mt-1 text-[11px] text-muted-foreground">Status: Published · Region: All</p>
        <div className="mt-3 flex justify-end gap-2 border-t border-border/70 pt-3 text-[11px]">
          <span className="rounded border border-border px-2.5 py-1">Reset</span>
          <span className="rounded bg-primary px-2.5 py-1 font-medium text-primary-foreground">Apply</span>
        </div>
      </div>
    ),
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];

export const drawerRows = [
  [
    'position',
    'string',
    'right',
    "Specifies the edge the floating drawer slides from: 'top', 'right', 'bottom', or 'left'.",
  ],
  ['isOpen', 'boolean', 'false', 'Controls whether the drawer is open or closed.'],
  ['onClose', 'function', '-', 'Callback function to be called when the drawer should be closed.'],
  ['width', 'string', '-', "Specifies the width of the drawer when position is 'left' or 'right'."],
  ['height', 'string', '-', "Specifies the height of the drawer when position is 'top' or 'bottom'."],
  ['overLayColor', 'string', 'rgba(0, 0, 0, 0.55)', 'Specifies the color of the overlay behind the drawer.'],
  ['className', 'string', '-', 'Additional CSS class to be applied to the drawer.'],
  ['style', 'object', '-', 'Additional inline styles to be applied to the drawer.'],
];

export const drawerHeaderRows = [
  ['closeButton', 'boolean', '-', 'Determines whether to show a close button in the header.'],
  ['onClose', 'function', '-', 'Callback function to be called when the close button is clicked.'],
  ['className', 'string', '-', 'Additional CSS class to be applied to the header.'],
  ['style', 'object', '-', 'Additional inline styles to be applied to the header.'],
];

export const drawerTitleRows = [
  ['className', 'string', '-', 'Additional CSS class to be applied to the title.'],
  ['style', 'object', '-', 'Additional inline styles to be applied to the title.'],
];

export const drawerBodyRows = [
  ['className', 'string', '-', 'Additional CSS class to be applied to the body.'],
  ['style', 'object', '-', 'Additional inline styles to be applied to the body.'],
];
