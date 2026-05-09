
import Link from "next/link";
import { Button } from "../ui/button";
import { Job } from "@/lib/types";

type JobItemProps = {
  job: Job
}


export default function JobItem({ job }: JobItemProps) {


  return (
    <article className="flex justify-between p-6 border border-black border-t-[5] hover:border-[#149BFC]">
      <h2 className="font-medium text-xl">{job.title} {job.id}</h2>
      <p>{job.company}</p>
      <p>{job.city}</p>
      <p>R${(job.salary).toFixed(2)}</p>

      <Button asChild className="cursor-pointer" variant={"outline"}>
        <Link href={`/vagas/${job.id}`} >
          Mais
        </Link>
      </Button>

    </article>

  )

}