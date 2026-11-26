import { SectionHeader, SectionHeaderTitle } from 'kalki-ui';
import { DocsDivider } from '@/components/shared/DocsDivider';
const GridBackgroundPage = () => {
  return (
    <div className="container">
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Grid Background</SectionHeaderTitle>
      </SectionHeader>
      <DocsDivider />
      <SectionHeader variant="transparent" size="md" align="center" className="py-16">
        <SectionHeaderTitle className="tracking-wide">Coming Soon</SectionHeaderTitle>
      </SectionHeader>
    </div>
  );
};

export default GridBackgroundPage;
