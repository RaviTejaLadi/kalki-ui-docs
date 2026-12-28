import { useId, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { Avatar, AvatarFallback, Badge, Button, Card, CardContent, Tag, TagText } from 'kalki-ui';

type ColumnId = 'backlog' | 'progress' | 'done';

interface KanbanTask {
  id: string;
  key: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  assignee: string;
  points: number;
  column: ColumnId;
}

const COLUMNS: Array<{ id: ColumnId; title: string; dotColor: string }> = [
  { id: 'backlog', title: 'Backlog', dotColor: 'var(--secondary)' },
  { id: 'progress', title: 'In Progress', dotColor: 'var(--primary)' },
  { id: 'done', title: 'Done', dotColor: 'var(--success)' },
];

const PRIORITY_VARIANT: Record<KanbanTask['priority'], 'danger' | 'warning' | 'light'> = {
  High: 'danger',
  Medium: 'warning',
  Low: 'light',
};

const INITIAL_TASKS: KanbanTask[] = [
  { id: 't1', key: 'KUI-241', title: 'Add paste & arrow support to OTP inputs', priority: 'High', assignee: 'AR', points: 3, column: 'progress' },
  { id: 't2', key: 'KUI-244', title: 'Audit dark-mode contrast on KPI sparklines', priority: 'Medium', assignee: 'EN', points: 2, column: 'backlog' },
  { id: 't3', key: 'KUI-248', title: 'Ship responsive mobile table scroll wrapper', priority: 'High', assignee: 'MC', points: 5, column: 'done' },
  { id: 't4', key: 'KUI-252', title: 'Draft onboarding wizard copy for SSO step', priority: 'Low', assignee: 'PM', points: 1, column: 'backlog' },
  { id: 't5', key: 'KUI-255', title: 'Connect webhook retry status indicators', priority: 'Medium', assignee: 'DB', points: 3, column: 'progress' },
  { id: 't6', key: 'KUI-259', title: 'Finalize invoice summary keyboard focus states', priority: 'Low', assignee: 'LW', points: 2, column: 'done' },
];

const DashKanbanMini = () => {
  const newTaskId = useId();
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_TASKS);
  const [adding, setAdding] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [announcement, setAnnouncement] = useState('');

  const moveTask = (task: KanbanTask, direction: -1 | 1) => {
    const order: ColumnId[] = ['backlog', 'progress', 'done'];
    const currentIdx = order.indexOf(task.column);
    const nextIdx = currentIdx + direction;
    if (nextIdx < 0 || nextIdx >= order.length) return;
    const nextColumn = order[nextIdx];
    const nextColumnTitle = COLUMNS[nextIdx].title;

    setTasks((prev) => prev.map((item) => (item.id === task.id ? { ...item, column: nextColumn } : item)));
    setAnnouncement(`Moved ${task.key} to ${nextColumnTitle}.`);
  };

  const handleAddTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = draftTitle.trim();
    if (!cleaned) return;
    const nextNum = 260 + tasks.length;
    const nextTask: KanbanTask = {
      id: `t-${Date.now()}`,
      key: `KUI-${nextNum}`,
      title: cleaned,
      priority: 'Medium',
      assignee: 'AR',
      points: 2,
      column: 'backlog',
    };
    setTasks((prev) => [nextTask, ...prev]);
    setDraftTitle('');
    setAdding(false);
    setAnnouncement(`Added ${nextTask.key} to Backlog.`);
  };

  return (
    <section className="w-full px-4 py-6 sm:px-6 lg:px-8" aria-label="Sprint kanban board">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-[1rem] leading-6 font-bold tracking-tight text-foreground">Sprint 14 · Q4 Polish</h2>
            <Badge variant="primary" pill size="sm">
              {tasks.length} tasks
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">Use quick arrow controls on any card to move work across stages.</p>
        </div>

        <Button type="button" variant="primary" size="sm" onClick={() => setAdding((prev) => !prev)} className="gap-1.5">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          New task
        </Button>
      </div>

      {announcement && (
        <div className="mb-3 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground" role="status">
          {announcement}
        </div>
      )}

      {adding && (
        <form onSubmit={handleAddTask} className="mb-4 flex flex-col gap-2 rounded-xl border border-border bg-card p-3 sm:flex-row sm:items-center">
          <label htmlFor={newTaskId} className="sr-only">
            New task title
          </label>
          <input
            id={newTaskId}
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="Describe the sprint task…"
            className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
          <div className="flex gap-2">
            <Button type="submit" variant="primary" size="sm">
              Add to Backlog
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setAdding(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {COLUMNS.map((col, colIndex) => {
          const columnTasks = tasks.filter((task) => task.column === col.id);
          return (
            <div key={col.id} className="flex flex-col rounded-2xl border border-border bg-muted/40 p-3">
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: col.dotColor }} aria-hidden="true" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{col.title}</h3>
                </div>
                <Badge variant="outline" pill size="sm" className="font-mono tabular-nums">
                  {columnTasks.length}
                </Badge>
              </div>

              <div className="flex flex-1 flex-col gap-2.5">
                {columnTasks.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-border bg-card/50 px-3 py-8 text-center text-xs text-muted-foreground">
                    No items in {col.title}
                  </div>
                ) : (
                  columnTasks.map((task) => (
                    <Card key={task.id} className="shadow-sm">
                      <CardContent className="space-y-3 p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium text-muted-foreground">{task.key}</span>
                          <Tag variant={PRIORITY_VARIANT[task.priority]} size="xs">
                            <TagText>{task.priority}</TagText>
                          </Tag>
                        </div>

                        <p className="text-sm font-medium leading-snug text-foreground">{task.title}</p>

                        <div className="flex items-center justify-between border-t border-border pt-2.5">
                          <div className="flex items-center gap-2">
                            <Avatar size="sm">
                              <AvatarFallback className="text-[10px] font-semibold">{task.assignee}</AvatarFallback>
                            </Avatar>
                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                              {task.points} pt
                            </span>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={colIndex === 0}
                              onClick={() => moveTask(task, -1)}
                              aria-label={`Move ${task.key} to previous column`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              disabled={colIndex === COLUMNS.length - 1}
                              onClick={() => moveTask(task, 1)}
                              aria-label={`Move ${task.key} to next column`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DashKanbanMini;
