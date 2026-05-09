import people2Img from '@/../public/people2.png'
import Image from 'next/image';

export default function Vagas() {
  return (
    <section className="flex mt-16">

      <div>
        <h1 className="text-[46px] font-black mb-16">O que você procura, <br />
          <span className="text-[#149BFC]">nós temos</span>!</h1>
        <p className="w-[466] mb-32">
          O CodanteVagas é a plataforma ideal para profissionais de diversas áreas que buscam novas oportunidades e empresas que precisam de talentos qualificados.

          <br />
          <br />

          Com uma interface intuitiva e fácil de usar, nosso board de vagas conecta profissionais de diferentes setores com as melhores empresas do mercado.

          <br />
          <br />

          Seja você um candidato em busca de seu próximo desafio ou uma empresa em busca de novos talentos, o CodanteVagas facilita a conexão entre candidatos e empregadores, promovendo o crescimento e a inovação em diversos setores.
        </p>
      </div>
      <div className="ml-12">
        <Image
          src={people2Img}
          alt="happy-persons"
        />
      </div>
    </section>
  );
}
