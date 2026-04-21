import Link from 'next/link'
import { footerNav } from '@/lib/nav'
import { siteConfig } from '@/lib/site'
import { Logo } from './logo'
import { NewsletterForm } from '@/components/forms/newsletter-form'

export function SiteFooter() {
  return (
    <footer className="footer-gradient-border bg-navy-900 text-graphite-200">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo tone="dark" />
            <p className="mt-4 max-w-xs text-sm text-graphite-300">
              An India gateway for sourcing, procurement technology, and digital
              operations — for global buyers who need one accountable partner.
            </p>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                India Procurement Monthly
              </p>
              <p className="mt-1 text-sm text-graphite-300">
                One email, last Friday of every month. No fluff.
              </p>
              <div className="mt-3">
                <NewsletterForm variant="dark" />
              </div>
            </div>
          </div>

          <FooterCol title="Solutions" items={footerNav.solutions} />
          <FooterCol title="Company" items={footerNav.company} />
          <FooterCol title="Resources" items={footerNav.resources} />
          <FooterCol title="Engage" items={footerNav.engage} />
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 py-6 text-xs text-graphite-400">
          <Certification>ISO 9001:2015</Certification>
          <Certification>IATA</Certification>
          <Certification>MTO</Certification>
          <Certification>EcoVadis</Certification>
          <Certification>ICS Madras Branch</Certification>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-graphite-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
            Registered in {siteConfig.registered}.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {footerNav.legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  items,
}: {
  title: string
  items: { label: string; href: string }[]
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
        {title}
      </h4>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-graphite-300 hover:text-white">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Certification({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
      <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
      {children}
    </span>
  )
}
