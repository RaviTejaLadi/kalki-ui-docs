import { Link } from 'react-router-dom';
import { DocsDivider } from '@/components/shared/DocsDivider';
import { SectionHeader, Div, SectionHeaderTitle } from 'kalki-ui';
const TypographyPage = () => {
  return (
    <div className="container">
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Typography</SectionHeaderTitle>
      </SectionHeader>
      <DocsDivider />
      <Div className="my-6 space-y-4 max-w-2xl">
        <ul className="list-disc space-y-3 pl-6 text-muted-foreground">
          <li>
            <Link to="/components/heading" className="text-primary underline underline-offset-4">
              Heading
            </Link>
          </li>
          <li>
            <Link to="/components/paragraph" className="text-primary underline underline-offset-4">
              Paragraph
            </Link>
          </li>
          <li>
            <Link to="/components/highlighter" className="text-primary underline underline-offset-4">
              Highlighter
            </Link>
          </li>
          <li>
            <Link to="/components/text-highlighter" className="text-primary underline underline-offset-4">
              Text Highlighter
            </Link>
          </li>
        </ul>
      </Div>
    </div>
  );
};

export default TypographyPage;
