import LegalPage from '../components/LegalPage'
import { EMAIL, PHONE_DISPLAY } from '../seo/site'

// Plain-language privacy policy that matches how this site actually works.
// Review it (ideally with a professional) and update it if you add new tools.
export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="20 December 2026">
      <p>
        This policy explains what information Autofy Agency (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects when you use
        autofyagency.in and how we use it. We are based in Hyderabad, Telangana, India.
      </p>

      <h2>Information you give us</h2>
      <p>
        Our contact form does not store your details on our servers. When you press &ldquo;Send via WhatsApp&rdquo;, the
        name, phone number, email, service, budget and message you typed are placed into a WhatsApp message on your
        device, and are only sent to us if you choose to send that message. If you contact us by WhatsApp, phone or
        email, we receive the details you share there.
      </p>
      <p>We use this information only to reply to you, prepare quotes and deliver the services you ask for.</p>

      <h2>Information collected automatically</h2>
      <ul>
        <li>
          <strong>Hosting logs:</strong> our hosting provider (Vercel) records standard technical data such as IP
          address, browser type and pages requested, to keep the site secure and working.
        </li>
        <li>
          <strong>Analytics:</strong> if enabled, Google Analytics collects anonymous usage data (pages visited,
          device, approximate location) using cookies, so we can understand which pages are useful.
        </li>
        <li>
          <strong>Fonts:</strong> fonts are loaded from Google Fonts, which receives your IP address when the page loads.
        </li>
      </ul>

      <h2>Sharing</h2>
      <p>
        We do not sell your personal information. We only share it with service providers that help us run the
        website and communicate with you (for example WhatsApp, Google and Vercel), or when the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry and project communication for as long as needed to serve you and meet legal and accounting
        obligations, and then delete it.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete the personal information we hold about you, and you can block
        cookies in your browser settings. Contact us using the details below.
      </p>

      <h2>Contact</h2>
      <p>
        Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call {PHONE_DISPLAY}.
      </p>
    </LegalPage>
  )
}
