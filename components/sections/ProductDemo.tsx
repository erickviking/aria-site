import { content } from "@/lib/content"

export default function ProductDemo() {
  const d = content.productDemo

  return (
    <section id="product-demo" className="section-padding bg-muted">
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

        <div className="space-y-20 lg:space-y-28 max-w-6xl mx-auto">
          {d.blocks.map((block, i) => (
            <div
              key={i}
              className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-4 text-text-primary leading-tight">
                  {block.title}
                </h3>
                <p className="text-lg text-text-secondary leading-relaxed">
                  {block.body}
                </p>
              </div>

              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="aspect-[4/3] bg-white rounded-xl border border-border shadow-sm flex items-center justify-center">
                  <p className="text-sm text-text-secondary px-4 text-center">
                    [Screenshot: {block.alt}]
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}