import { LegalLayout } from '@/components/site/legal-layout'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Terms of Use',
  description:
    'Terms governing the use of orsayinternational.com.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of Use"
      subtitle="The terms governing your use of orsayinternational.com."
      lastUpdated="April 2026"
    >
      <p>
        These terms govern use of orsayinternational.com (the “Site”). By
        accessing the Site, you agree to these terms.
      </p>

      <h2>Content</h2>
      <p>
        Site content is owned by Orsay International Pvt. Ltd. or licensed to
        us. No reproduction, distribution, or commercial use is permitted
        without our prior written consent.
      </p>

      <h2>Accuracy</h2>
      <p>
        Content is provided “as is”. Orsay makes no warranty of fitness for a
        particular purpose. Nothing on the Site constitutes professional
        advice; consult a qualified practitioner for your specific situation.
      </p>

      <h2>Liability</h2>
      <p>
        To the maximum extent permitted by law, Orsay is not liable for
        indirect or consequential loss arising from your use of the Site. Our
        aggregate liability under these terms, to the extent not excluded by
        law, is limited to the greater of INR 10,000 or the fees paid by you
        to Orsay in the twelve months preceding the claim.
      </p>

      <h2>Third-party links</h2>
      <p>
        We are not responsible for the content of any third-party site linked
        from the Site. Visiting those links is at your own discretion.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India. The courts at Delhi
        have exclusive jurisdiction over any dispute arising from them.
      </p>
    </LegalLayout>
  )
}
