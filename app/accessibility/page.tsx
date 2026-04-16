import { LegalLayout } from '@/components/site/legal-layout'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Accessibility Statement',
  description:
    'Orsay is committed to WCAG 2.2 Level AA conformance. Report any barriers you encounter.',
  path: '/accessibility',
})

export default function AccessibilityPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Accessibility Statement"
      subtitle="Our commitment to an inclusive Site."
      lastUpdated="April 2026"
    >
      <p>
        Orsay is committed to WCAG 2.2 Level AA conformance across
        orsayinternational.com. We audit against Axe on every release and
        review manually for keyboard, screen-reader, and colour-contrast
        accessibility.
      </p>

      <h2>Known limitations</h2>
      <p>
        We are continually improving. Any known barriers are tracked in our
        public issue backlog and addressed on a priority basis.
      </p>

      <h2>Report a barrier</h2>
      <p>
        If you find an accessibility barrier, please email{' '}
        <a href="mailto:accessibility@orsayinternational.com">
          accessibility@orsayinternational.com
        </a>{' '}
        and we will respond within five working days.
      </p>
    </LegalLayout>
  )
}
