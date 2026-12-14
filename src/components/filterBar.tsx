import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTaskStore } from '@/store/tasksStore';
import { useStyling } from '@/hooks/tasksHooks';
import { sizeClass } from '@/lib/typography';
import type { Priority } from '@/types';

const ALL_VALUE = '__all__';

export default function FilterBar(): React.ReactElement {
  const search = useTaskStore((s) => s.search);
  const priority = useTaskStore((s) => s.priority);
  const setSearch = useTaskStore((s) => s.setSearch);
  const setPriority = useTaskStore((s) => s.setPriority);
  const { police } = useStyling();
  const textCls = sizeClass(police);

  return (
    <Field orientation="horizontal" className="grid-row-2 grid gap-2">
      <Input
        autoFocus
        className={`h-12 ${textCls}`}
        type="text"
        placeholder="Search tasks…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex justify-end">
        <Select
          value={priority || ALL_VALUE}
          onValueChange={(v) => setPriority(v === ALL_VALUE ? '' : (v as Priority))}
        >
          <SelectTrigger className={`w-fit max-w-48 cursor-pointer ${textCls}`}>
            <SelectValue placeholder="All priorities" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel className={textCls}>Priority</SelectLabel>
              <SelectItem value={ALL_VALUE}>All</SelectItem>
              <SelectItem value="High" className="text-destructive">
                High
              </SelectItem>
              <SelectItem value="Mid" className="text-blue-800">
                Mid
              </SelectItem>
              <SelectItem value="Low" className="text-green-800">
                Low
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Field>
  );
}
