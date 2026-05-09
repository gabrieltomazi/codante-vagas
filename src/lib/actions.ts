'use server'

import { redirect } from "next/navigation";


export async function deleteJob(_prevState: any, formData: FormData) {

  console.log(formData)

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