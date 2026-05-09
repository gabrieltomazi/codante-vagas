'use server'

import { redirect } from "next/navigation";


export async function deleteJob(_prevState: any, formData: FormData) {

  const jobId = formData.get("jobId")

  const res = await fetch(`https://apis.codante.io/api/job-board/jobs/${jobId}`, {
    method: 'DELETE'
  })

  if (!res.ok) {
    throw new Error("Deu erro")
  }

  redirect('/vagas')

}


export async function createJob(_prevState: any, formData: FormData) {


  const res = await fetch(`https://apis.codante.io/api/job-board/jobs`, {
    method: 'POST',
    body: formData
  })

  if (!res.ok) {
    return {
      error: true,
      message: (await res.json()).message,
    }
  }

  redirect('/vagas')

}

export async function editJob(_prevState: any, formData: FormData) {

  const jobId = formData.get("jobId")
  formData.delete("jobId")

  const createJob = await fetch(`https://apis.codante.io/api/job-board/jobs`, {
    method: 'POST',
    body: formData
  })

  if (!createJob.ok) {
    throw new Error("Erro ao editar vaga")
  }

  const deleteRes = await fetch(`https://apis.codante.io/api/job-board/jobs/${jobId}`,{
    method: 'DELETE'
  })

  if (!deleteRes.ok) {
    throw new Error("Nova vaga criada, mas erro ao apagar a vaga antiga")
  }

  redirect('/vagas')
}