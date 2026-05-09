import { Footer } from "@/components/layout/Footer";
import { NavBar } from "@/components/layout/Navbar";
import type { Metadata } from "next";
import { Maven_Pro } from "next/font/google";
import "./globals.css";

const mavenPro = Maven_Pro({
  subsets: ['latin'],
  variable: '--font-maven-pro'
});

export const metadata: Metadata = {
  title: "CodanteVagas",
  description: "O CodanteVagas conecta candidatos a empregos ideais, oferecendo funcionalidades intuitivas para busca e gerenciamento de vagas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={(mavenPro.variable)}>
      <body>

        <div className="min-h-screen flex flex-col">

          <NavBar />
          <main className="flex flex-1">
            {children}
          </main>
          <Footer />

        </div>

      </body>
    </html >
  );
}
