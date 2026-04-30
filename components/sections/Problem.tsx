import { content } from "@/lib/content"
import { getIcon } from "@/lib/icons"

export default function Problem() {
  const p = content.problem

  return (
    <section id="problem" className="section-padding bg-muted">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="eyebrow mb-4">{p.eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-text-primary leading-tight tracking-tight">
            {p.title}
          </h2>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            {p.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {p.cards.map((card, i) => {
            const Icon = getIcon(card.icon)
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-text-primary leading-tight">
                  {card.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">{card.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}