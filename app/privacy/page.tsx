import { LegalLayout } from '@/components/site/legal-layout'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How Orsay International collects, uses, and protects your personal data — aligned with DPDPA 2023 and GDPR.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="How Orsay International collects, uses, and protects your personal data."
      lastUpdated="April 2026"
    >
      <p>
        Orsay International Pvt. Ltd. (“Orsay”, “we”, “us”) respects your
        privacy. This policy describes what personal data we collect, how we
        use it, and your rights.
      </p>

      <h2>Data we collect</h2>
      <ul>
        <li>Contact data: name, work email, phone, company, role, country.</li>
        <li>Technical data: IP address, browser, device, pages visited.</li>
        <li>
          Cookies: strictly necessary, performance, functional, and — with
          consent — marketing.
        </li>
        <li>
          Recruitment data: CV, covering letter, LinkedIn URL, notice period
          and expected compensation, when you apply for a role.
        </li>
      </ul>

      <h2>Purposes</h2>
      <ul>
        <li>Responding to enquiries and delivering contracted services.</li>
        <li>Recruitment.</li>
        <li>Marketing — only with your consent.</li>
        <li>Legal and regulatory compliance.</li>
      </ul>

      <h2>Legal basis</h2>
      <p>
        Under GDPR and DPDPA 2023 we rely on contract, legitimate interest,
        consent, and legal obligation depending on the processing activity. We
        document the basis for each processing activity in our internal record.
      </p>

      <h2>Sharing</h2>
      <p>
        We use the sub-processors listed on our{' '}
        <a href="/trust">Trust Centre</a>. We do not sell your data to third
        parties.
      </p>

      <h2>Retention</h2>
      <p>
        We retain personal data only for as long as is necessary for the stated
        purpose or as required by law. Typical retention windows are published
        in our internal retention schedule and available to clients under NDA.
      </p>

      <h2>Your rights</h2>
      <p>
        You have the right to access, rectify, erase, port, or object to the
        processing of your personal data, and to withdraw consent at any time.
        To exercise any of these rights, contact{' '}
        <a href="mailto:privacy@orsayinternational.com">
          privacy@orsayinternational.com
        </a>
        .
      </p>

      <h2>Grievance officer</h2>
      <p>
        Under DPDPA 2023, our designated grievance officer is Nilesh Kumar
        Sinha. Reach the office at{' '}
        <a href="mailto:privacy@orsayinternational.com">
          privacy@orsayinternational.com
        </a>
        .
      </p>

      <h2>Updates</h2>
      <p>
        We post changes to this policy on this page. Material changes are also
        notified to active contacts by email.
      </p>
    </LegalLayout>
  )
}
