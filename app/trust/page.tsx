import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { Prose } from '@/components/site/prose'
import { BulletList } from '@/components/site/bullet-list'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Trust Centre',
  description:
    'Public summary of Orsay’s security posture, sub-processors, and compliance roadmap.',
  path: '/trust',
})

const subprocessors = [
  { name: 'Amazon Web Services (AWS)', country: 'ap-south-1 / eu-west-1', function: 'Cloud hosting, storage, compute.' },
  { name: 'Vercel', country: 'Global edge', function: 'Marketing site hosting and edge functions.' },
  { name: 'HubSpot', country: 'EU', function: 'CRM and marketing automation.' },
  { name: 'Mapbox', country: 'US', function: 'Maps and geocoding for office pages.' },
  { name: 'Resend', country: 'US', function: 'Transactional email delivery.' },
  { name: 'Cloudinary', country: 'US', function: 'Image optimisation and delivery.' },
  { name: 'Anthropic', country: 'US', function: 'AI concierge language-model inference.' },
]

export default function TrustCentrePage() {
  return (
    <>
      <Hero
        eyebrow="Trust"
        title="How Orsay keeps your data, your operations, and your audit safe."
        subtitle="Public summary of Orsay’s security posture, sub-processors, and compliance roadmap. Detailed documentation available to customers and qualified prospects under NDA."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionEyebrow>Governance</SectionEyebrow>
            <h3 className="mt-3 font-display text-2xl text-navy-900">
              Policies and incident response
            </h3>
            <Prose className="mt-4">
              <p>
                Orsay operates a written information security policy, a code of
                conduct, and an incident-response playbook. Exceptions require
                Director sign-off. Incidents are reported per DPDPA and, where
                applicable, GDPR timelines.
              </p>
            </Prose>
          </div>
          <div>
            <SectionEyebrow>Infrastructure</SectionEyebrow>
            <h3 className="mt-3 font-display text-2xl text-navy-900">
              Cloud, encryption, backup
            </h3>
            <BulletList
              className="mt-4"
              items={[
                'Primary hosting on AWS ap-south-1; DR in a separate region.',
                'TLS 1.3 in transit across all managed systems.',
                'AES-256 at rest, customer-managed KMS keys where required.',
                'Backups encrypted and retained to policy. Restores tested quarterly.',
              ]}
            />
          </div>
          <div>
            <SectionEyebrow>Application security</SectionEyebrow>
            <h3 className="mt-3 font-display text-2xl text-navy-900">SSDLC</h3>
            <BulletList
              className="mt-4"
              items={[
                'SAST and dependency scanning in CI on every build.',
                'Annual independent penetration test.',
                'Role-based access, MFA, SSO for production.',
                'Change management and peer code review for all merges.',
              ]}
            />
          </div>
          <div>
            <SectionEyebrow>Data protection</SectionEyebrow>
            <h3 className="mt-3 font-display text-2xl text-navy-900">
              DPDPA and GDPR
            </h3>
            <BulletList
              className="mt-4"
              items={[
                'DPDPA 2023 aligned — data fiduciary obligations documented.',
                'GDPR-aware architecture; standard contractual clauses for EU transfers.',
                'Client data residency options for regulated sectors.',
                'Data-subject rights workflow: access, rectification, erasure, portability.',
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="max-w-3xl">
          <SectionEyebrow>Sub-processors</SectionEyebrow>
          <SectionHeading className="mt-3">
            Current sub-processor list.
          </SectionHeading>
          <p className="mt-5 text-graphite-500">
            The third parties with whom Orsay shares client personal data as part
            of service delivery. Changes are announced on this page with at
            least 30 days’ notice.
          </p>
        </div>
        <div className="mt-10 overflow-hidden rounded-xl border border-graphite-200 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-navy-50 text-left text-xs font-semibold uppercase tracking-widest text-navy-700">
                <th className="px-4 py-3">Sub-processor</th>
                <th className="px-4 py-3">Country / region</th>
                <th className="px-4 py-3">Function</th>
              </tr>
            </thead>
            <tbody>
              {subprocessors.map((s) => (
                <tr key={s.name} className="border-t border-graphite-100">
                  <td className="px-4 py-3 font-medium text-navy-900">{s.name}</td>
                  <td className="px-4 py-3 text-graphite-500">{s.country}</td>
                  <td className="px-4 py-3 text-graphite-500">{s.function}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="default" padding="md">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionEyebrow>Certifications</SectionEyebrow>
            <BulletList
              className="mt-4"
              items={[
                'ISO 9001:2015 — in force.',
                'SOC 2 Type II — roadmap, target 2026.',
                'EcoVadis — sustainability assessed annually.',
              ]}
            />
          </div>
          <div>
            <SectionEyebrow>Report a vulnerability</SectionEyebrow>
            <p className="mt-4 text-graphite-500">
              We welcome coordinated disclosure. Please email{' '}
              <a
                className="text-navy-700 underline"
                href="mailto:security@orsayinternational.com"
              >
                security@orsayinternational.com
              </a>{' '}
              with reproduction steps. We acknowledge within two working days.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
