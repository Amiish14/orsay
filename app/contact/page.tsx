import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { ContactForm } from '@/components/forms/contact-form'
import { offices } from '@/content/offices'
import { buildMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { Mail, Phone, MessageCircle, Calendar, MapPin } from 'lucide-react'

export const metadata = buildMetadata({
  title: 'Contact',
  description:
    'Book a 30-minute call with an Orsay director or regional lead. We respond to every qualified enquiry within one working day.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Let’s have a straight conversation."
        subtitle="We respond to every qualified enquiry within one working day. If your question is time-sensitive, use the 30-minute call booking below."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-3" id="book">
          <div className="rounded-xl border border-graphite-200 bg-white p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-navy-50 text-navy-700">
              <Calendar className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl text-navy-900">
              Book a 30-min call
            </h3>
            <p className="mt-3 text-sm text-graphite-500">
              Pick a slot with the right regional lead based on your topic.
              Calendar embed goes live with the production Calendly key.
            </p>
            <a
              className="mt-6 inline-flex text-sm font-semibold text-navy-700 hover:text-navy-500"
              href="https://calendly.com/orsay-international/30min"
              target="_blank"
              rel="noreferrer"
            >
              Open calendar →
            </a>
          </div>
          <div className="rounded-xl border border-graphite-200 bg-white p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-navy-50 text-navy-700">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl text-navy-900">Direct</h3>
            <ul className="mt-3 space-y-2 text-sm text-graphite-600">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-graphite-400" />
                <a href={`tel:${siteConfig.phone.landline}`}>
                  {siteConfig.phone.landline}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5 text-graphite-400" />
                WhatsApp {siteConfig.phone.mobile}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-graphite-400" />
                <a
                  href={`mailto:${siteConfig.email.connect}`}
                  className="hover:text-navy-500"
                >
                  {siteConfig.email.connect}
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-graphite-200 bg-white p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-navy-50 text-navy-700">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl text-navy-900">Scope it first</h3>
            <p className="mt-3 text-sm text-graphite-500">
              Not sure what you need yet? Try the India Market-Entry Wizard —
              five questions, two-page personalised brief.
            </p>
            <a
              className="mt-6 inline-flex text-sm font-semibold text-navy-700 hover:text-navy-500"
              href="/contact#wizard"
            >
              Start the wizard →
            </a>
          </div>
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionEyebrow>Send a message</SectionEyebrow>
            <SectionHeading className="mt-3 text-3xl md:text-4xl">
              Tell us the outline.
            </SectionHeading>
            <p className="mt-5 text-graphite-500">
              One form, clearly routed. Your message lands with a director or
              the right regional lead based on the topic you pick.
            </p>
          </div>
          <div className="md:col-span-7">
            <div className="rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="default" padding="md">
        <div className="max-w-3xl">
          <SectionEyebrow>Offices</SectionEyebrow>
          <SectionHeading className="mt-3">
            Six offices. Pan-India delivery.
          </SectionHeading>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offices.map((o) => (
            <div
              key={o.city}
              className="rounded-xl border border-graphite-200 bg-white p-6"
            >
              <div className="flex items-center gap-2 text-gold-600">
                <MapPin className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  {o.city}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg text-navy-900">
                {o.label}
              </h3>
              {o.address && (
                <p className="mt-2 text-sm text-graphite-500">{o.address}</p>
              )}
              <a
                href={`mailto:${o.email}`}
                className="mt-3 block text-sm text-navy-700 hover:text-navy-500"
              >
                {o.email}
              </a>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
