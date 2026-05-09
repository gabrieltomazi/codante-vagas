import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";



export function JobInput({ id, label, defaultValue }: { id: string, label: string, defaultValue: string | number | undefined }) {

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>
        {label}
      </Label>
      <Input id={id} defaultValue={defaultValue} name={id} />
    </div>

  )

}