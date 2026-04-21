import Link from 'next/link'
import { Hero } from '@/components/site/hero'
import { Section, SectionHeading } from '@/components/ui/section'
import { industries } from '@/content/industries'
import { buildMetadata } from '@/lib/seo'
import { ArrowUpRight } from 'lucide-react'

export const metadata = buildMetadata({
  title: 'Industries',
  description:
    'Sector depth is the difference between agent and partner. Orsay’s engineering and procurement capability is organised around the industries that build and power modern India.',
  path: '/industries',
})

export default function IndustriesHubPage() {
  return (
    <>
      <Hero
        eyebrow="Industries"
        title="Sector depth is the difference between agent and partner."
        subtitle="Orsay’s engineering and procurement capability is organised around the industries that build and power modern India — each with its own playbook, supplier panel, and compliance context."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-2">
          {industries.map((i) => (
            <Link
              key={i.slug}
              href={`/industries/${i.slug}`}
              className="group block"
            >
              <article className="flex h-full flex-col gap-4 rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm transition hover:border-navy-500/30 hover:shadow-card-md">
                <h3 className="font-display text-2xl text-navy-900 tracking-display group-hover:text-navy-500">
                  {i.title}
                </h3>
                <p className="text-sm font-medium text-gold-600">{i.tagline}</p>
                <p className="text-graphite-500 leading-relaxed">{i.body}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-navy-500">
                  Explore {i.title} <ArrowUpRight className="h-4 w-4" />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
