import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import JobPostingCard from "./jobPostingCard";
import { Job } from "@/lib/types";

async function fetchJob(jobId: string) {
  const res = await fetch(`https://apis.codante.io/api/job-board/jobs/${jobId}`, {
    cache: 'no-store'
  });

  if (!res.ok) return undefined

  const data = await res.json();

  return data.data
}



export default async function VagaIndividual({
  params
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params
  const jobId = id
  const job = await fetchJob(jobId)

  if (!job) {

    notFound()

  }


  return (

    <div className="container mx-auto max-w-4xl p-4">
      <div className="mb-6">
        <Link
          href="/vagas"
          className="text-muted-foreground hover:text-foreground inline-flex items-center"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Todas as Vagas
        </Link>
      </div>
      <JobPostingCard job={job} />
    </div>

  )

}