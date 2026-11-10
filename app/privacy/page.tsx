import type { Metadata } from "next";
import { InfoPage } from "../_components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Nemeo",
  description: "How Nemeo handles information in the app and on this website.",
};

export default function PrivacyPage() {
  return <InfoPage
    eyebrow="Privacy"
    title="Privacy Policy"
    intro="This policy explains what information Nemeo handles in its iPhone app and on this website. Nemeo does not require an account. Media processing stays on your iPhone; versions with usage analytics offer a separate, optional choice before analytics collection begins."
    note="Last updated: November 10, 2026"
    sections={[
      {
        title: "Information in the Nemeo app",
        content: <>
          <p>When you allow access to your Photos library, Nemeo reads the photos and videos you choose or make available to the app, along with information needed to show and process them, such as asset identifiers, media type, size, dimensions, and dates. Nemeo uses this information to build a local media index, estimate optimization results, and find similar screenshots.</p>
          <p>Media analysis, similarity checks, and optimization happen on your iPhone. The app stores its media index, analysis results, and operation status locally so its features can work across launches. Nemeo does not upload your photos, videos, or this local index to a Nemeo server. Your original media remains in Photos unless you choose an action in the app that replaces or deletes it.</p>
          <p>If an item is stored in iCloud and is not available on your iPhone, iOS may retrieve it from iCloud when needed. Apple handles that service under Apple’s own terms and privacy policy.</p>
        </>,
      },
      {
        title: "Information you send us",
        content: <p>If you email us, we receive the email address and any information you choose to include. We use it to respond to your question or support request. Email is handled by the email services used to send and receive the message. Please avoid including photos, videos, or other sensitive information unless it is needed to resolve your request.</p>,
      },
      {
        title: "Optional app analytics",
        content: <>
          <p>Versions of Nemeo that include Google Analytics for Firebase collect usage analytics only if you choose Allow. Earlier versions without Firebase do not send these analytics. You can decline without losing any app features, and change or withdraw your choice in Settings → Usage analytics. You can read this policy from the consent prompt before deciding.</p>
          <p>If you allow analytics, Nemeo sends app launches and sessions, onboarding and feature interactions, optimization progress milestones and result views, selected quality and media type, file counts and aggregate file sizes, operation durations, and technical error codes with the app version and the code location that recorded the error. Firebase also processes an app-installation identifier, device model, operating system and language, and approximate region derived from a masked IP address.</p>
          <p>These events are associated with an app-installation identifier, so we do not describe them as fully anonymous. Nemeo does not attach an account, name or email address to analytics. Your photos, videos, filenames, album names, media identifiers and file paths are not sent to Firebase. Free disk capacity and low-storage error reports are not sent to analytics.</p>
          <p>We use this information to understand feature usage, evaluate optimization results and diagnose problems. We do not use it for targeted advertising, sell it to data brokers or combine it with other companies’ data for advertising. IDFA and IDFV collection, advertising personalization and advertising consent are disabled in this integration.</p>
          <p>Google processes analytics on its infrastructure, which may be outside your country. See <a href="https://firebase.google.com/support/privacy">Privacy and Security in Firebase</a> and <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a> for more information.</p>
        </>,
      },
      {
        title: "Website hosting",
        content: <p>This website does not include Nemeo analytics or advertising scripts. It is hosted by GitHub Pages. GitHub may log and store visitors’ IP addresses for security purposes under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a>.</p>,
      },
      {
        title: "Storage and deletion",
        content: <>
          <p>The app’s media index and analysis results are stored on your iPhone, not on Nemeo servers. You can revoke Photos access in iOS Settings or remove Nemeo from your iPhone. Removing the app does not delete the original photos and videos in your Photos library.</p>
          <p>Withdrawing analytics consent stops future event collection and resets the local analytics identifier and locally stored analytics data. It does not automatically delete data already received by Google. User-level and event-level analytics follow the retention setting of our Google Analytics property; aggregated reports may remain for longer. Contact us for questions or deletion requests. We may need additional information to locate records because analytics are not associated with an email address or account.</p>
          <p>We keep support correspondence only as needed to respond and handle the request. To ask about or request deletion of an email you sent us, contact us at <a href="mailto:im.studio.app@gmail.com">im.studio.app@gmail.com</a>.</p>
        </>,
      },
      {
        title: "Children’s privacy and App Store age rating",
        content: <p>Nemeo’s current App Store age rating is 4+. Apple’s age rating describes content suitability and may vary by region; it is not a privacy consent rule. The app does not ask for an account or personal details. If you believe a child has sent us personal information by email, contact us and we will review the request.</p>,
      },
      {
        title: "Third-party services",
        content: <p>The app relies on Apple’s Photos and, where applicable, iCloud services. Optional app analytics uses Google Analytics for Firebase as described above. This website is hosted by GitHub Pages. When you use those services, their providers may process information under their own terms and privacy policies. Nemeo does not control those providers’ independent practices.</p>,
      },
      {
        title: "Changes to this policy",
        content: <p>We may update this policy when the app or website changes. The updated version will be posted on this page with a revised date.</p>,
      },
      {
        title: "Contact us",
        content: <p>For privacy questions or requests, email <a href="mailto:im.studio.app@gmail.com">im.studio.app@gmail.com</a>.</p>,
      },
    ]}
  />;
}
