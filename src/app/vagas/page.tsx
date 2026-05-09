import JobItem from "@/components/cards/JobItem";
import { Job } from "@/lib/types";


async function fetchJobs() {
  const res = await fetch('https://apis.codante.io/api/job-board/jobs', {
    cache: 'no-store'
  });
  const json = await res.json();
  const jobs: Job[] = json.data;

  if (!res.ok) {
    throw new Error('Ops, alguma coisa deu errada!')
  }
  return jobs
}

export default async function Vagas() {


  const jobs = await fetchJobs()


  return (
    <div>
      <h1 className="text-3xl font-black mb-14">Todas as Vagas</h1>
      <div className="space-y-4">
        {jobs.map((job) => (
          <JobItem
            key={job.id}
            job={job}
          />
        ))}
      </div>

    </div>
  );
}
