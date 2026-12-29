import { Toggle, ToggleGroup, ToggleGroupItem } from 'kalki-ui';
export const TogglePreviews = {
  basic: (
    <div className="flex flex-col items-center gap-3.5">
      <Toggle variant="outline" defaultPressed>
        Toggle
      </Toggle>
      <ToggleGroup type="multiple" defaultValue={['italic']} variant="outline">
        <ToggleGroupItem value="bold" aria-label="Bold">
          B
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          I
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          U
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
};
