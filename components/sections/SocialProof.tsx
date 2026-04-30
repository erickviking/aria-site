import { content } from "@/lib/content"

export default function SocialProof() {
  const s = content.socialProof

  return (
    <section id="social-proof" className="section-padding bg-muted">
      <div className="container">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="eyebrow mb-4">{s.eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-text-primary leading-tight tracking-tight">
            {s.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 max-w-4xl mx-auto">
          {s.specialties.map((specialty, i) => (
            <span
              key={i}
              className="font-serif text-lg md:text-xl text-text-primary"
            >
              {specialty}
              {i < s.specialties.length - 1 && (
                <span className="ml-8 text-border">·</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}