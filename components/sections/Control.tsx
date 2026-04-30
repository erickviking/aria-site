import { content } from "@/lib/content"
import { getIcon } from "@/lib/icons"

export default function Control() {
  const c = content.control

  return (
    <section id="control" className="section-padding bg-white">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="eyebrow mb-4">{c.eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-text-primary leading-tight tracking-tight">
            {c.title}
          </h2>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {c.items.map((item, i) => {
            const Icon = getIcon(item.icon)
            return (
              <div key={i} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 mx-auto">
                  <Icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2 text-text-primary leading-tight">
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