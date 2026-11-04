import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useTaskStore } from '@/store/tasksStore.ts'
import { useStyling } from '@/hooks/tasksHooks.ts'
   
export default function FilterBar(): React.ReactElement {
    const search = useTaskStore((state) => state.search);
    const priority = useTaskStore((state) => state.priority);
    const setSearch = useTaskStore((state) => state.setSearch);
    const setPriority = useTaskStore((state) => state.setPriority);
    const {police} = useStyling()


    return (
        <Field orientation="horizontal" className="grid grid-row-2 gap-2">
            <Input autoFocus className={`h-12 text-${police}`}
                type="text" placeholder="seach a tasks..."
                value={search} onChange={e => setSearch(e.target.value)} />

            <div className="flex justify-end ">
                <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger className={`text-${police} cursor-pointer w-fit max-w-48`}>
                        <SelectValue placeholder={priority || 'All'} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup >
                            <SelectLabel className={`text-${police}`}>Priority</SelectLabel>
                            <SelectItem  value="">All</SelectItem>
                            <SelectItem  value="High" className="text-destructive">High</SelectItem>
                            <SelectItem  value="Mid" className="text-blue-800">Mid</SelectItem>
                            <SelectItem  value="Low" className="text-green-800">Low</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </Field>
    )
}