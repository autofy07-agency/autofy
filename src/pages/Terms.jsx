import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import { EMAIL } from '../seo/site'

// General website terms. Project-specific terms (scope, price, payment
// schedule, ownership) belong in each client's written quote or agreement.
export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="20 December 2026">
      <p>
        These terms apply to your use of autofyagency.in, operated by Autofy Agency, Hyderabad, Telangana, India. By
        using the site you agree to them.
      </p>

      <h2>Our services</h2>
      <p>
        Information on this website describes the services we offer. The exact scope, timeline, price and payment
        terms for any project are set out in a written quote or agreement that we both accept before work begins. If
        that agreement differs from these terms, the agreement applies.
      </p>

      <h2>Portfolio and content</h2>
      <p>
        Projects shown on this site are examples of our work. Text, design, images and code on this website belong to
        Autofy Agency or the respective owners and may not be copied without permission.
      </p>

      <h2>Third-party links</h2>
      <p>
        Our site links to other websites, including live client projects. We are not responsible for the content or
        practices of those sites.
      </p>

      <h2>No guarantees</h2>
      <p>
        We work hard to keep this website accurate and available, but we provide it &ldquo;as is&rdquo;. Search engine
        rankings and marketing results depend on factors outside our control, so we do not guarantee specific
        positions or outcomes.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent allowed by law, Autofy Agency is not liable for indirect or consequential losses arising from
        the use of this website.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and courts in Hyderabad, Telangana have jurisdiction.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or use our{' '}
        <Link to="/contact">contact page</Link>. See also our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  )
}
