import type { Metadata } from "next"
import { LegalList, LegalSection } from "@/components/legal-section"
import { PageShell } from "@/components/page-shell"
import {
  companyName,
  companyNumber,
  icoRegistration,
  legalEmail,
  legalLastUpdated,
  registeredOffice,
} from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy · ASKNIGHTS",
  description: "How ASKNIGHTS LIMITED handles personal data on this website and by email.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
}

const mail = (
  <a href={`mailto:${legalEmail}`} className="text-white underline-offset-4 hover:underline">
    {legalEmail}
  </a>
)

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy">
      <p className="text-sm text-white/60">Last updated: {legalLastUpdated}</p>
      <p>
        This page explains how {companyName} (&ldquo;ASKNIGHTS&rdquo;, &ldquo;we&rdquo;) uses personal
        data. We are a company registered in England and Wales (company number {companyNumber}, registered
        office {registeredOffice}). We are the controller of the data described here. We are registered
        with the Information Commissioner&rsquo;s Office under reference {icoRegistration}.
      </p>

      <LegalSection title="What this website collects">
        <p>
          This site has no accounts, no payment flow and no contact form. It does not use analytics,
          advertising or tracking scripts, and it does not set cookies of its own. The only personal data
          we receive comes from the ways you choose to contact us, and from ordinary web server records.
        </p>
        <p>
          Visitors to asknights.org also pass through Cloudflare, which may set a short-lived security
          cookie and record the IP address to block abusive traffic. That cookie is not an advertising
          cookie, and we do not use it to recognise you across other sites.
        </p>
        <LegalList>
          <li>
            <strong className="text-white">Email.</strong> If you write to us, for example to submit art,
            we receive your email address, your name if you give it, and whatever you send.
          </li>
          <li>
            <strong className="text-white">Art submissions.</strong> These arrive by email. We keep the
            files and links you send, and any details about the work and its artist.
          </li>
          <li>
            <strong className="text-white">Social media.</strong> If you message us on X or Instagram, we
            see your handle and your message. Those platforms have their own privacy policies.
          </li>
          <li>
            <strong className="text-white">Server records.</strong> Our hosting provider records technical
            data such as your IP address and browser type when you visit, to deliver the site and keep it
            secure.
          </li>
        </LegalList>
        <p>
          Some pages show artwork loaded from third-party storage services (for example IPFS or Arweave
          gateways). When a page loads, your browser connects to those services directly, and they can see
          your IP address. We do not control them.
        </p>
      </LegalSection>

      <LegalSection title="Why we use it, and our lawful basis">
        <LegalList>
          <li>
            To reply to you and assess submissions: our legitimate interests in running ASKNIGHTS and
            answering people who contact us (UK GDPR Article 6(1)(f)). Where you ask us to take steps
            towards an agreement with you, it is that agreement (Article 6(1)(b)).
          </li>
          <li>
            To run and secure the website: our legitimate interests (Article 6(1)(f)).
          </li>
          <li>
            To keep company and tax records: a legal obligation (Article 6(1)(c)).
          </li>
        </LegalList>
        <p>We do not sell personal data. We do not use it for automated decisions about you.</p>
      </LegalSection>

      <LegalSection title="Who we share it with">
        <p>Only with the providers that run this site and our email, and where the law requires:</p>
        <LegalList>
          <li>
            <strong className="text-white">Vercel</strong> hosts this website and keeps the server records
            described above.
          </li>
          <li>
            <strong className="text-white">Cloudflare</strong> serves asknights.org and runs the security
            check in front of that domain.
          </li>
          <li>
            <strong className="text-white">Bluehost</strong> receives email sent to @asknights.org, at
            mail.asknights.org.
          </li>
          <li>
            <strong className="text-white">X and Instagram</strong>, if you message us there. Those
            platforms handle your message under their own rules.
          </li>
        </LegalList>
        <p>
          Vercel, Cloudflare and Bluehost may process this data outside the UK, including in the United
          States. Where they do, we rely on a safeguard UK law recognises: the UK Extension to the EU-US
          Data Privacy Framework where that provider is certified under it, or the UK International Data
          Transfer Agreement or Addendum.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <LegalList>
          <li>Emails and submissions that do not lead to anything: up to 12 months after the last message.</li>
          <li>Correspondence with artists, partners and press we work with: up to 24 months after our last contact, unless we agree otherwise.</li>
          <li>Records we must keep by law, such as company and accounting records: for the legal period, usually six years.</li>
          <li>Server records: kept by Vercel for a short period under its own settings.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>Under UK data protection law you can ask us to:</p>
        <LegalList>
          <li>tell you what data we hold about you and give you a copy;</li>
          <li>correct data that is wrong;</li>
          <li>delete your data, in some cases;</li>
          <li>restrict how we use your data, in some cases;</li>
          <li>give you your data in a portable format, where it applies;</li>
          <li>stop using your data where we rely on legitimate interests.</li>
        </LegalList>
        <p>
          To use any of these rights, email {mail}. We will answer within one month. If you are unhappy
          with our response, you can complain to the Information Commissioner&rsquo;s Office (our
          registration is {icoRegistration}) at{" "}
          <a
            href="https://ico.org.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline-offset-4 hover:underline"
          >
            ico.org.uk
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>Questions about this page or your data: {mail}.</p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          If we add analytics, a contact form or any other tool that collects data, we will update this
          page before it goes live.
        </p>
      </LegalSection>
    </PageShell>
  )
}
