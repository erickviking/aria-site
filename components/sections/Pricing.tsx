import { content } from "@/lib/content"
import { Check } from "lucide-react"

export default function Pricing() {
  const p = content.pricing

  return (
    <section id="pricing" className="section-padding bg-white">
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
          {p.plans.map((plan) => {
            const cardClass = plan.highlighted
              ? "relative rounded-2xl border-2 border-primary p-8 flex flex-col shadow-xl bg-white"
              : "relative rounded-2xl border border-border p-8 flex flex-col bg-white"

            const ctaClass = plan.highlighted
              ? "bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-hover transition-colors text-center"
              : "border-2 border-border text-text-primary px-6 py-3 rounded-lg font-medium hover:border-primary hover:text-primary transition-colors text-center"

            return (
              <div key={plan.name} className={cardClass}>
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-4 py-1.5 rounded-full font-semibold whitespace-nowrap">
                    {plan.tag}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-semibold mb-1">{plan.name}</h3>
                  {!plan.highlighted && (
                    <p className="text-sm text-text-secondary italic">{plan.tag}</p>
                  )}
                </div>

                <div className="mb-2">
                  <span className="font-serif text-5xl font-semibold">{plan.price}</span>
                  <span className="text-text-secondary">{plan.period}</span>
                </div>
                {plan.billing && (
                  <p className="text-sm text-text-secondary mb-8">{plan.billing}</p>
                )}
                {!plan.billing && <div className="mb-8"></div>}

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm">
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href="#final-cta" className={ctaClass}>Agendar demonstração</a>
              </div>
            )
          })}
        </div>

        <p className="text-center text-sm text-text-secondary mt-12">{p.microcopy}</p>
      </div>
    </section>
  )
}