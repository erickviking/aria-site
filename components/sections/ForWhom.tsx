import { content } from "@/lib/content"
import { Check, X } from "lucide-react"

export default function ForWhom() {
  const f = content.forWhom

  return (
    <section id="for-whom" className="section-padding bg-muted">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-text-primary leading-tight tracking-tight">
            {f.title}
          </h2>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            {f.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-10 border-2 border-primary/20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-success" strokeWidth={2.5} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-text-primary">
                {f.forYou.title}
              </h3>
            </div>
            <ul className="space-y-4">
              {f.forYou.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-text-primary">
                  <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-10 border border-border">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <X className="w-5 h-5 text-accent" strokeWidth={2.5} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-text-primary">
                {f.notForYou.title}
              </h3>
            </div>
            <ul className="space-y-4">
              {f.notForYou.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-text-secondary">
                  <X className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}