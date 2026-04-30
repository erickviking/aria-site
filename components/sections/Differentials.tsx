import { content } from "@/lib/content"
import { getIcon } from "@/lib/icons"

export default function Differentials() {
  const d = content.differentials

  return (
    <section id="differentials" className="section-padding bg-white">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="eyebrow mb-4">{d.eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-text-primary leading-tight tracking-tight">
            {d.title}
          </h2>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            {d.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {d.items.map((item, i) => {
            const Icon = getIcon(item.icon)
            return (
              <div
                key={i}
                className="p-6 rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/5 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-sans font-semibold text-base mb-2 text-text-primary leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}