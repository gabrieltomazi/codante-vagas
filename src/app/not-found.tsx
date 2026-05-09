import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import notFoundImage from '@/../public/notFoundImage.png'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 py-10 text-center ">
      <h1 className="font-black text-center text-4xl">Nada encontrado aqui...</h1>
      <Image
        src={notFoundImage}
        alt="image-not-found"
        width={500}
        height={500}
        className="w-xl mx-auto"
      />
      <p className="text-2xl">Não foi possível encontrar a página solicitada</p>
      <Link href="/" className="mx-auto" >
        <Button className="cursor-pointer p-6">Voltar à Home</Button>
      </Link>
    </main>
  )

}
