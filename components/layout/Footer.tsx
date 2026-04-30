import Link from "next/link"
import { content } from "@/lib/content"
import { Mail, MessageCircle } from "lucide-react"

export default function Footer() {
  const f = content.footer
  const whatsappNumber = f.contact.whatsapp.replace(/\D/g, "")
  const whatsappUrl = "https://wa.me/" + whatsappNumber
  const emailUrl = "mailto:" + f.contact.email

  return (
    <footer className="bg-muted border-t border-border">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-2">
            <p className="font-serif text-2xl font-semibold text-primary mb-3">Aria</p>
            <p className="text-sm text-text-secondary max-w-xs">{f.tagline}</p>
          </div>

          {f.columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-sans font-semibold text-sm mb-4 text-text-primary">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-sans font-semibold text-sm mb-4 text-text-primary">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a href={whatsappUrl} className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary">
                  <MessageCircle size={16} />
                  <span>{f.contact.whatsapp}</span>
                </a>
              </li>
              <li>
                <a href={emailUrl} className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary">
                  <Mail size={16} />
                  <span>{f.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border space-y-4">
          <p className="text-xs text-text-secondary text-center">
            (c) 2026 Aria Saude. Todos os direitos reservados. CNPJ: XX.XXX.XXX/XXXX-XX
          </p>
          <p className="text-xs text-text-secondary leading-relaxed text-center max-w-3xl mx-auto">
            {f.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  )
}