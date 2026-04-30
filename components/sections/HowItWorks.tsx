import { content } from "@/lib/content"

export default function HowItWorks() {
  const h = content.howItWorks

  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="eyebrow mb-4">{h.eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-text-primary leading-tight tracking-tight">
            {h.title}
          </h2>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            {h.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 max-w-6xl mx-auto">
          {h.steps.map((step) => (
            <div key={step.number}>
              <div className="font-serif text-6xl lg:text-7xl font-semibold text-primary/25 mb-4 leading-none">
                {step.number}
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-text-primary leading-tight">
                {step.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-text-secondary mt-16 max-w-2xl mx-auto">
          {h.microcopy}
        </p>
      </div>
    </section>
  )
}