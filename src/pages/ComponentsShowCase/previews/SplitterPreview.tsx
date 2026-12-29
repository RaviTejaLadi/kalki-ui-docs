import { Splitter, SplitterPane } from 'kalki-ui';
export const SplitterPreviews = {
  basic: (
    <div className="w-full overflow-hidden rounded-lg border border-border/80 bg-card">
      <Splitter orientation="horizontal" height="84px" withHandle>
        <SplitterPane initialSize="50%">
          <div className="flex h-full items-center justify-center px-3 text-xs font-medium text-muted-foreground">
            Left pane
          </div>
        </SplitterPane>
        <SplitterPane initialSize="50%">
          <div className="flex h-full items-center justify-center px-3 text-xs font-medium text-muted-foreground">
            Right pane
          </div>
        </SplitterPane>
      </Splitter>
    </div>
  ),
};
