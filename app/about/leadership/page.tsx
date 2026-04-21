import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { leaders } from '@/content/leadership'
import { buildMetadata } from '@/lib/seo'
import { User } from 'lucide-react'

export const metadata = buildMetadata({
  title: 'Leadership',
  description:
    'Meet the directors and senior leadership behind Orsay International — operators who have spent decades in procurement, logistics, and enterprise technology.',
  path: '/about/leadership',
})

export default function LeadershipPage() {
  return (
    <>
      <Hero
        eyebrow="Leadership"
        title="The people behind the platform."
        subtitle="Orsay is led by operators who have spent decades in procurement, logistics, and enterprise technology — with the scar tissue to prove it."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-8 md:grid-cols-2">
          {leaders.map((l) => (
            <article
              key={l.slug}
              className="flex flex-col gap-6 rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm"
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-navy-900 text-white"
                  aria-hidden
                >
                  <User className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-navy-900">
                    {l.name}
                  </h2>
                  <p className="text-sm font-medium uppercase tracking-widest text-gold-600">
                    {l.title}
                  </p>
                </div>
              </div>
              <p className="text-graphite-500 leading-relaxed">{l.bio}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Scaling the bench</SectionEyebrow>
          <SectionHeading className="mt-3">
            Extended leadership
          </SectionHeading>
          <p className="mt-5 text-graphite-500">
            Orsay is scaling its senior bench to support the next phase of
            growth. Open slots for Head of Technology, Head of Client Services,
            and Head of India Representation are being actively filled.
            Profiles will be added here upon onboarding.
          </p>
        </div>
      </Section>
    </>
  )
}
