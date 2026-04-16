import { LegalLayout } from '@/components/site/legal-layout'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'DPDPA & GDPR',
  description:
    'How Orsay aligns with India’s Digital Personal Data Protection Act 2023 and the EU General Data Protection Regulation.',
  path: '/dpdpa-gdpr',
})

export default function DpdpaGdprPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="DPDPA & GDPR"
      subtitle="Our data-protection posture under Indian and EU law."
      lastUpdated="April 2026"
    >
      <p>
        Orsay operates in alignment with India’s Digital Personal Data
        Protection Act 2023 (DPDPA) and, where applicable, the EU General Data
        Protection Regulation (GDPR).
      </p>

      <h2>Data principals’ rights (DPDPA §11–14)</h2>
      <ul>
        <li>Right to access information about processing.</li>
        <li>Right to correction, completion, updating, and erasure.</li>
        <li>Right of grievance redressal.</li>
        <li>Right to nominate another individual to exercise rights.</li>
      </ul>

      <h2>Data fiduciary obligations</h2>
      <ul>
        <li>Lawful processing.</li>
        <li>Purpose limitation.</li>
        <li>Data minimisation.</li>
        <li>Accuracy.</li>
        <li>Storage limitation.</li>
        <li>Security safeguards.</li>
        <li>Accountability.</li>
      </ul>

      <h2>DPO / Grievance Officer</h2>
      <p>
        Nilesh Kumar Sinha serves as our Grievance Officer under DPDPA.
        Contact{' '}
        <a href="mailto:privacy@orsayinternational.com">
          privacy@orsayinternational.com
        </a>{' '}
        to reach the office.
      </p>

      <h2>EU representative</h2>
      <p>
        An EU representative will be appointed when our EU data-subject
        footprint warrants it. Once appointed, contact details will be
        published here.
      </p>

      <h2>Cross-border transfer</h2>
      <p>
        Where personal data is transferred across borders, we use standard
        contractual safeguards and, where appropriate, additional technical
        controls such as pseudonymisation and encryption.
      </p>

      <h2>Incident notification</h2>
      <p>
        We notify incidents in line with DPDPA and, where applicable, GDPR
        Article 33 timelines.
      </p>
    </LegalLayout>
  )
}
