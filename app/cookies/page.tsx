import { LegalLayout } from '@/components/site/legal-layout'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Cookie Policy',
  description:
    'How Orsay uses cookies and similar technologies on orsayinternational.com.',
  path: '/cookies',
})

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Cookie Policy"
      subtitle="What cookies we use, why, and how you can control them."
      lastUpdated="April 2026"
    >
      <p>
        We use cookies in four categories. On first visit, a consent banner
        offers granular consent per category. You can change preferences at
        any time via the “Cookie preferences” link in the footer.
      </p>

      <h2>Categories</h2>
      <ul>
        <li>
          <strong>Strictly necessary.</strong> Session, CSRF, and similar
          cookies required for the Site to work. Always on.
        </li>
        <li>
          <strong>Performance.</strong> Google Analytics 4 and Microsoft
          Clarity — aggregated analytics to improve the Site.
        </li>
        <li>
          <strong>Functional.</strong> Language and theme preferences that
          improve your experience.
        </li>
        <li>
          <strong>Marketing.</strong> HubSpot and LinkedIn Insight Tag — only
          set with your consent.
        </li>
      </ul>

      <h2>Your controls</h2>
      <p>
        You can review and change your cookie preferences at any time using
        the “Cookie preferences” link in the footer. You can also use your
        browser settings to block cookies, though some parts of the Site may
        not work as intended without them.
      </p>
    </LegalLayout>
  )
}
