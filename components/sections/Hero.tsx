import { content } from "@/lib/content"

export default function Hero() {
  const h = content.hero

  return (
    <section className="pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow mb-6">{h.eyebrow}</p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-6 text-text-primary">
              {h.headline}
            </h1>
            <p className="text-lg md:text-xl text-text-secondary mb-8 leading-relaxed">
              {h.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <a href="#final-cta" className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-hover transition-colors inline-block text-center">
                {h.primaryCta}
              </a>
              <a href="#how-it-works" className="border-2 border-border text-text-primary px-6 py-3 rounded-lg font-medium hover:border-primary hover:text-primary transition-colors inline-block text-center">
                {h.secondaryCta}
              </a>
            </div>
            <p className="text-xs text-text-secondary">{h.microcopy}</p>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-muted to-white rounded-2xl border border-border shadow-sm flex items-center justify-center">
              <div className="text-center px-6">
                <p className="text-text-secondary text-sm font-medium mb-2">
                  Mockup em producao
                </p>
                <p className="text-xs text-text-secondary/60">
                  Painel + WhatsApp lado a lado
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}