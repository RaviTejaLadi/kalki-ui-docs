import { docsData } from '@/types/docsData';
import { BasicModalExample } from '../examples/BasicModalExample';
import DifferentSizes from '../examples/DifferentSizes';

export const docs: docsData[] = [
  {
    title: 'Basic Modal',
    desc: 'A simple modal with a header, body, and footer.',
    code: `
import React, { useState } from "react";
import { Modal, Button, ModalHeader, ModalFooter, ModalTitle, ModalBody } from "kalki-ui";
const BasicModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal open={isOpen} size="md" onClose={() => setIsOpen(false)} position="top">
        <ModalHeader closeButton onClose={() => setIsOpen(false)}>
          <ModalTitle>Modal Title</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <p>This is the modal content.</p>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setIsOpen(false)}>Close</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default BasicModalExample;
`,
    snippet: <BasicModalExample />,
  },
  {
    title: 'Different Sizes Modal',
    desc: 'Modals support multiple sizes: sm, md, lg, xl, 2xl, and fullscreen. Fullscreen covers the entire viewport.',
    code: `
import React, { useState } from "react";
import { Modal, Button, Box, ModalHeader, ModalTitle, ModalBody } from "kalki-ui";

type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl" | "fullscreen";

const DifferentSizes = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [size, setSize] = useState<ModalSize>("sm");

  const handleModal = (nextSize: ModalSize, open: boolean) => {
    setSize(nextSize);
    setIsOpen(open);
  };

  return (
    <Box>
      <Box style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {(["sm", "md", "lg", "xl", "2xl", "fullscreen"] as ModalSize[]).map((item) => (
          <Button key={item} onClick={() => handleModal(item, true)}>
            {item}
          </Button>
        ))}
      </Box>
      <Modal open={isOpen} size={size} onClose={() => setIsOpen(false)}>
        <ModalHeader closeButton onClose={() => setIsOpen(false)}>
          <ModalTitle>{size} Modal</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <p>This is a {size}-sized modal.</p>
        </ModalBody>
      </Modal>
    </Box>
  );
};

export default DifferentSizes;
`,
    snippet: <DifferentSizes />,
  },
  {
    level: 'advanced',
    title: 'Destructive Confirmation Dialog Pattern',
    desc: 'Compose Modal with clear consequence copy, secondary Cancel, and danger confirmation actions.',
    code: `<Modal open={confirmOpen} size="sm" onClose={() => setConfirmOpen(false)}>\n  <ModalHeader closeButton onClose={() => setConfirmOpen(false)}>\n    <ModalTitle>Delete workspace?</ModalTitle>\n  </ModalHeader>\n  <ModalBody>\n    <p className="text-sm text-muted-foreground">All deployments, secrets, and audit logs will be permanently deleted.</p>\n  </ModalBody>\n  <ModalFooter className="flex justify-end gap-2">\n    <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>\n    <Button variant="danger" onClick={handleDelete}>Delete forever</Button>\n  </ModalFooter>\n</Modal>`,
    snippet: (
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4 text-left shadow-sm">
        <p className="text-sm font-semibold text-foreground">Delete workspace?</p>
        <p className="mt-1 text-xs text-muted-foreground">All deployments, secrets, and audit logs will be permanently removed.</p>
        <div className="mt-4 flex justify-end gap-2 text-xs">
          <span className="rounded-lg border border-border px-3 py-1 font-medium">Cancel</span>
          <span className="rounded-lg bg-red-600 px-3 py-1 font-semibold text-white">Delete forever</span>
        </div>
      </div>
    ),
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];

export const modalProps = [
  ['open', 'boolean', '-', 'Controls whether the modal is open or closed. Required prop.'],
  ['onClose', '() => void', '-', 'Called when the overlay is clicked (or when you wire close actions).'],
  [
    'position',
    '"top" | "right" | "bottom" | "left" | "center"',
    '"center"',
    'Specifies the position of the modal within the viewport.',
  ],
  [
    'size',
    '"sm" | "md" | "lg" | "xl" | "2xl" | "fullscreen"',
    '"md"',
    'Specifies the size of the modal. Use "fullscreen" to occupy the entire viewport.',
  ],
  ['overLayColor', 'string', 'rgba(0, 0, 0, 0.65)', 'Background color of the overlay behind the modal.'],
  ['overlayZIndex', 'number', '40', 'z-index of the overlay.'],
  ['modalZIndex', 'number', '50', 'z-index of the modal dialog.'],
  ['className', 'string', '-', 'Additional CSS classes for the modal panel.'],
];

export const modalHeaderProps = [
  ['closeButton', 'boolean', '-', 'Determines whether to show a close button in the header.'],
  ['onClose', 'function', '-', 'Callback function to be called when the close button is clicked.'],
  ['height', 'string', '-', 'Specifies the height of the header.'],
  ['className', 'string', '-', 'Additional CSS classes for the header.'],
];

export const modalTitleProps = [
  ['children', 'node', '-', 'The content of the modal title.'],
  ['className', 'string', '-', 'Additional CSS classes for the title.'],
];

export const modalBodyProps = [
  ['height', 'string', '-', 'Specifies the height of the body.'],
  ['children', 'node', '-', 'The main content of the modal.'],
  ['className', 'string', '-', 'Additional CSS classes for the body.'],
];

export const modalFooterProps = [
  ['height', 'string', '-', 'Specifies the height of the footer.'],
  ['children', 'node', '-', 'Footer actions such as buttons.'],
  ['className', 'string', '-', 'Additional CSS classes for the footer.'],
];
