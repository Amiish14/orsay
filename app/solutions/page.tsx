import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { solutions } from '@/content/solutions'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Solutions',
  description:
    'Seven Orsay solutions — sourcing, procurement technology, and digital operations — each designed to solve a specific bottleneck in the India journey.',
  path: '/solutions',
})

export default function SolutionsHubPage() {
  return (
    <>
      <Hero
        eyebrow="Solutions"
        title="Seven products. One operating system for your India business."
        subtitle="Each Orsay solution solves a specific bottleneck in the India journey — and each one is designed to talk to the others, so you never have to build integrations you didn’t ask for."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-2">
          {solutions.map((s) => (
            <Link
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="group block"
            >
              <article className="flex h-full flex-col gap-4 rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm transition hover:border-navy-500/30 hover:shadow-card-md">
                {s.eyebrow && (
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    {s.eyebrow}
                  </span>
                )}
                <h2 className="font-display text-2xl text-navy-900 tracking-display group-hover:text-navy-500">
                  {s.title}
                </h2>
                <p className="text-graphite-500 leading-relaxed">{s.tagline}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-navy-500">
                  Explore {s.title} <ArrowUpRight className="h-4 w-4" />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
