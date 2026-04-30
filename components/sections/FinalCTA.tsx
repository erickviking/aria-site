import { content } from "@/lib/content"

export default function FinalCTA() {
  const c = content.finalCta
  const calLink = "https://cal.com/quelson-coelho-k0pykg/demo-aria"
  const ctaClass = "bg-white text-primary px-8 py-4 rounded-lg font-medium hover:bg-white/90 transition-colors inline-block mb-4"

  return (
    <section id="final-cta" className="py-24 md:py-32 bg-primary text-white">
      <div className="container max-w-3xl text-center">
        <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6 leading-tight tracking-tight">
          {c.headline}
        </h2>
        <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-2xl mx-auto">
          {c.subheadline}
        </p>

        <a href={calLink} target="_blank" rel="noopener noreferrer" className={ctaClass}>{c.cta}</a>

        <p className="text-sm text-white/60">{c.microcopy}</p>
      </div>
    </section>
  )
}