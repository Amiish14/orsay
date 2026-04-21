import Link from 'next/link'
import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { posts } from '@/content/posts'
import { formatDate } from '@/lib/utils'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Blog',
  description:
    'Field notes, playbooks and long-form analysis from Orsay’s operators.',
  path: '/resources/blog',
})

export default function BlogIndexPage() {
  return (
    <>
      <Hero
        eyebrow="Blog"
        title="Long-form thinking on India procurement."
        subtitle="Every post is written by an Orsay operator — not a content agency. No gated fluff, no generic frameworks."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-10">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/resources/blog/${p.slug}`}
              className="group grid gap-4 rounded-xl border border-graphite-200 bg-white p-8 transition hover:border-navy-500/30 hover:shadow-card-md md:grid-cols-5"
            >
              <div className="md:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                  {p.topic}
                </p>
                <p className="mt-2 text-xs text-graphite-400">
                  {formatDate(p.publishedAt)}
                </p>
                <p className="text-xs text-graphite-400">{p.readingTime}</p>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-display text-2xl text-navy-900 group-hover:text-navy-500">
                  {p.title}
                </h2>
                <p className="mt-3 text-graphite-500 leading-relaxed">{p.dek}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
