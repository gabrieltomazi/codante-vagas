import Logo from './Logo'
import { FaGithub, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";



export function Footer() {
  return (
    <footer className="bg-black py-10 w-full text-white ">
      <main className="flex justify-between border-b max-w-5xl mx-auto pb-2">

        <div className="max-w-sm ">

          <Logo bg="dark" className='mb-3' />
          <p>
            O CodanteVagas conecta candidatos a empregos ideais,
            oferecendo funcionalidades intuitivas para busca e
            gerenciamento de vagas.
          </p>

        </div>
        <div className="flex gap-3">

          <FaInstagram size={24} className='cursor-pointer hover:text-blue-400' />
          <FaGithub size={24} className='cursor-pointer hover:text-blue-400' />
          <MdEmail size={24} className='cursor-pointer hover:text-blue-400' />
        </div>
      </main>

    </footer>
  )

}