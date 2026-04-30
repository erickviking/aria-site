import type { Metadata } from "next"
import { Inter, Fraunces } from "next/font/google"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Aria - A primeira secretaria medica de IA do Brasil para consultorios particulares",
  description: "Aria atende seus pacientes no WhatsApp 24h por dia, qualifica cada conversa e agenda direto na sua Google Agenda. Construida exclusivamente para consultorios particulares.",
  metadataBase: new URL("https://ariasaude.ia.br"),
  openGraph: {
    title: "Aria - Secretaria medica de IA para consultorios particulares",
    description: "Atende, qualifica e agenda pacientes no WhatsApp 24h por dia.",
    url: "https://ariasaude.ia.br",
    siteName: "Aria Saude",
    locale: "pt_BR",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={inter.variable + " " + fraunces.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}