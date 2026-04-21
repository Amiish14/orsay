import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { Prose } from '@/components/site/prose'
import { NewsletterForm } from '@/components/forms/newsletter-form'
import { posts, getPost } from '@/content/posts'
import { formatDate } from '@/lib/utils'
import { buildMetadata } from '@/lib/seo'

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const p = getPost(params.slug)
  if (!p) return {}
  return buildMetadata({
    title: p.title,
    description: p.dek,
    path: `/resources/blog/${p.slug}`,
  })
}

function renderBody(md: string) {
  // Minimal markdown: split on double newlines, handle ## and **bold**.
  return md.split(/\n\n+/).map((block, i) => {
    if (block.startsWith('## ')) {
      return (
        <h2 key={i} className="mt-10 font-display text-2xl text-navy-900">
          {block.replace(/^## /, '')}
        </h2>
      )
    }
    const parts = block.split(/(\*\*[^*]+\*\*)/g)
    return (
      <p key={i} className="mt-5 leading-relaxed text-graphite-600">
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={j} className="text-navy-900">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={j}>{part}</span>
          ),
        )}
      </p>
    )
  })
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const p = getPost(params.slug)
  if (!p) notFound()
  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 2)

  return (
    <>
      <Hero eyebrow={p.topic} title={p.title} subtitle={p.dek}>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-xs uppercase tracking-widest text-graphite-300">
          <span>By {p.author}</span>
          <span>{formatDate(p.publishedAt)}</span>
          <span>{p.readingTime} read</span>
        </div>
      </Hero>

      <Section tone="default" padding="md">
        <div className="mx-auto max-w-3xl">
          <article>{renderBody(p.body)}</article>
          {p.takeaways && (
            <div className="mt-12 rounded-xl border border-gold-500/30 bg-gold-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">
                Key takeaways
              </p>
              <ul className="mt-4 space-y-2 text-graphite-700">
                {p.takeaways.map((t, i) => (
                  <li key={i}>— {t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="font-display text-2xl text-navy-900">
            Get the India Procurement Monthly
          </h3>
          <p className="mt-3 text-graphite-500">
            One email, last Friday of every month. Long-form analysis, curated
            links, and the occasional field note.
          </p>
          <div className="mt-6 flex justify-center">
            <NewsletterForm />
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="default" padding="md">
          <div className="mx-auto max-w-5xl">
            <h3 className="font-display text-2xl text-navy-900">Read next</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/resources/blog/${r.slug}`}
                  className="group flex flex-col gap-2 rounded-xl border border-graphite-200 bg-white p-6 transition hover:border-navy-500/30 hover:shadow-card-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                    {r.topic}
                  </p>
                  <h4 className="font-display text-lg text-navy-900 group-hover:text-navy-500">
                    {r.title}
                  </h4>
                  <p className="text-sm text-graphite-500">{r.dek}</p>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}
    </>
  )
}
