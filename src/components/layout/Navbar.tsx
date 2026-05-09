import { cn } from '@/lib/utils'
import Logo from './Logo'
import { buttonVariants } from '../ui/button'
import Link from 'next/link'

export function NavBar() {
  return (

    <nav className='flex justify-between items-center w-full px-10 lg:px-52 py-6 shadow-xl'>
      <div>
        <Logo />
      </div>
      <ul className='flex items-center gap-8 '>
        <Link href='/' className={cn(buttonVariants({ variant: "link" }))} >Home</Link>
        <Link href='/sobre' className={cn(buttonVariants({ variant: "link" }))}   >Sobre</Link>
        <Link href='/vagas' className={cn(buttonVariants({ variant: "link" }))} >Vagas</Link>
        <Link href='/vagas/cadastro' className={cn(buttonVariants({ variant: "link" }))} >Cadastrar Vaga</Link>
      </ul>
    </nav>

  )


}