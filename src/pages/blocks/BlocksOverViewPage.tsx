import { Card, CardContent } from 'kalki-ui';
import { DocsDivider } from '@/components/shared/DocsDivider';
import { Link } from 'react-router-dom';
import { categorizedBlocksRoutesData } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';

const BlocksOverViewPage = () => {
  return (
    <div className="docs-width py-6">
      <h1 className="docs-page-title">Blocks</h1>
      <DocsDivider />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-2.5">
        {categorizedBlocksRoutesData.map((item, index) => {
          return (
            <Link to={item.path} key={index} className="min-w-0">
              <Card className="h-full w-full transition hover:border-[var(--docs-accent)]">
                <CardContent className="p-3 text-sm font-medium">{item.category}</CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BlocksOverViewPage;
