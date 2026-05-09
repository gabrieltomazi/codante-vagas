import { Button } from "@/components/ui/button";
import Link from "next/link";
import peopleImg from '@/../public/people.png'
import Image from "next/image";

export default function Home() {
  return (
    <section className="text-center">

      <h1 className="text-5xl font-black font-display w-xl mx-auto">
        Diga adeus às longas buscas para uma vaga
      </h1>

      <Button asChild className="mt-12" variant={'outline'}>
        <Link href="/vagas">
          Busque Uma Vaga
        </Link>
      </Button>

      <Image
        src={peopleImg}
        alt="Ilustração de pessoas"
        className="mx-auto mt-12"
      />

    </section>
  );
}
