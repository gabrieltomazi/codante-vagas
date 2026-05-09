'use client'

import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Job } from "@/lib/types";
import { JobInput } from "./jobInput";
import { useActionState } from "react";
import { editJob } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function JobDialog({ job }: { job: Job }) {

  const [state, editJobAction, pending] = useActionState(editJob, null)

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] overflow-y-auto">
        <form action={editJobAction}>
          <input type="hidden" name="jobId" value={job.id} />
          <DialogHeader>
            <DialogTitle className="text-2xl mb-3">Editar Vaga</DialogTitle>
            <DialogDescription className="sr-only">
              Formulário para editar os dados da vaga.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 ">
            <JobInput defaultValue={job.title} id="title" label="Título da Vaga" />
            <JobInput defaultValue={job.company} id="company" label="Nome da empresa" />
            <JobInput defaultValue={job.company_website} id="company_website" label="Site da empresa" />
            <JobInput defaultValue={job.city} id="city" label="Cidade" />
            <div className="flex flex-col gap-1">
              <Label htmlFor="schedule">Período</Label>
              <select
                id="schedule"
                name="schedule"
                defaultValue={job.schedule}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:text-sm"
              >
                <option value="full-time">Período Integral</option>
                <option value="part-time">Meio-Período</option>
              </select>
            </div>
            <JobInput defaultValue={job.salary} id="salary" label="Salário" />
            <JobInput defaultValue={job.number_of_positions} id="number_of_positions" label="Quantidade de vagas" />
            <div className="flex flex-col gap-1">
              <Label htmlFor="description">Descrição da vaga</Label>
              <Textarea id="description" name="description" defaultValue={job.description} />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="requirements">Requisitos</Label>
              <Textarea id="requirements" name="requirements" defaultValue={job.requirements} />
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button className="rounded-md" variant={"outline"}>Cancelar</Button>
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog >

  )

}