import Link from 'next/link'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { posts } from '@/content/posts'
import { formatDate } from '@/lib/utils'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Resources',
  description:
    'Long-form analysis, playbooks, and field notes from Orsay’s operators on India sourcing, procurement and operations.',
  path: '/resources',
})

const featured = posts[0]
const rest = posts.slice(1)

export default function ResourcesHubPage() {
  return (
    <>
      <Hero
        eyebrow="Resources"
        title="Sharper thinking on India sourcing and procurement."
        subtitle="Long-form analysis, playbooks, and field notes from Orsay’s operators. No gated fluff — if we publish it, you can read it."
      />

      <Section tone="default" padding="md">
        <Link href={`/resources/blog/${featured.slug}`} className="group block">
          <article className="flex flex-col gap-5 rounded-2xl border border-graphite-200 bg-white p-8 shadow-card-sm transition hover:shadow-card-md md:p-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
              Featured · {featured.topic}
            </p>
            <h2 className="font-display text-3xl text-navy-900 tracking-display group-hover:text-navy-500 md:text-4xl">
              {featured.title}
            </h2>
            <p className="max-w-2xl text-lg text-graphite-500 leading-relaxed">
              {featured.dek}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-graphite-400">
              <span>{formatDate(featured.publishedAt)}</span>
              <span>·</span>
              <span>{featured.readingTime} read</span>
            </div>
          </article>
        </Link>
      </Section>

      <Section tone="muted" padding="md">
        <div className="flex items-end justify-between">
          <div>
            <SectionEyebrow>Latest</SectionEyebrow>
            <SectionHeading className="mt-3">From the blog</SectionHeading>
          </div>
          <Button asChild variant="outline">
            <Link href="/resources/blog">All articles</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/resources/blog/${p.slug}`}
              className="group block h-full"
            >
              <article className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-6 transition hover:border-navy-500/30 hover:shadow-card-md">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                  {p.topic}
                </p>
                <h3 className="font-display text-lg text-navy-900 group-hover:text-navy-500">
                  {p.title}
                </h3>
                <p className="text-sm text-graphite-500">{p.dek}</p>
                <p className="mt-auto text-xs text-graphite-400">
                  {formatDate(p.publishedAt)} · {p.readingTime}
                </p>
              </article>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/resources/whitepapers"
            className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-8 transition hover:border-navy-500/30"
          >
            <SectionEyebrow>Whitepapers</SectionEyebrow>
            <h3 className="font-display text-2xl text-navy-900">
              Deep-dive reports
            </h3>
            <p className="text-graphite-500">
              Long-form research on specific India procurement questions, from
              landed cost to PSU auction design.
            </p>
          </Link>
          <Link
            href="/resources/webinars"
            className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-8 transition hover:border-navy-500/30"
          >
            <SectionEyebrow>Webinars</SectionEyebrow>
            <h3 className="font-display text-2xl text-navy-900">
              Live and on-demand
            </h3>
            <p className="text-graphite-500">
              Monthly sessions with Orsay practitioners and invited clients on
              specific sourcing and operations themes.
            </p>
          </Link>
        </div>
      </Section>
    </>
  )
}
