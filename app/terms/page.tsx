import type { Metadata } from "next"
import Link from "next/link"
import { LegalList, LegalSection } from "@/components/legal-section"
import { PageShell } from "@/components/page-shell"
import {
  companyName,
  companyNumber,
  contactEmail,
  icoRegistration,
  legalEmail,
  legalLastUpdated,
  registeredOffice,
} from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms · ASKNIGHTS",
  description: "Terms of use for the ASKNIGHTS website, operated by ASKNIGHTS LIMITED.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
}

const mail = (
  <a href={`mailto:${legalEmail}`} className="text-white underline-offset-4 hover:underline">
    {legalEmail}
  </a>
)

export default function TermsPage() {
  return (
    <PageShell title="Terms">
      <p className="text-sm text-white/60">Last updated: {legalLastUpdated}</p>
      <p>
        These terms apply to your use of this website. The site is run by {companyName}, a company
        registered in England and Wales (company number {companyNumber}, registered office{" "}
        {registeredOffice}). By using the site you agree to them. If you do not agree, please do not use
        the site.
      </p>

      <LegalSection title="Using the site">
        <p>
          You may browse the site for your own personal, lawful use. Please do not copy it in bulk, scrape
          it, interfere with how it works, or use it in a way that breaks the law. We may change, suspend
          or remove any part of the site at any time. Some parts are drafts and are marked as such.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <LegalList>
          <li>
            The ASKNIGHTS name and logo, our curation methodology, and the text, design and code of this
            site belong to {companyName} or its founder, Sebastian Clej, or are used with permission. You
            may not reuse them without our written consent.
          </li>
          <li>
            Artworks shown on the site belong to their artists or current holders. What you may do with
            each work depends on the licence attached to its token. We do not grant rights in any
            artwork.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="No financial advice">
        <p>
          Everything on this site is for education and information only. It is not financial,
          investment, legal or tax advice, and it is not an offer or a recommendation to buy, sell or
          hold any token, artwork or other asset. Digital art and tokens can lose value, and markets can
          change quickly. Do your own research and take independent advice before you decide anything.
        </p>
      </LegalSection>

      <LegalSection title="Submissions">
        <p>
          You can send us art by email. When you do, you confirm that you are the artist or are
          authorised by them, and that you have the right to share the work with us. You keep ownership
          of your work. You give us permission to view and assess it. We will not publish or promote your
          work without your agreement. Sending a submission does not guarantee that we will select it,
          reply, or work with you. How we handle your data is in our{" "}
          <Link href="/privacy" className="text-white underline-offset-4 hover:underline">
            Privacy page
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Links and third parties">
        <p>
          The site links to and loads content from other services, such as marketplaces, blockchain
          explorers and storage networks. We do not control them and are not responsible for them.
          Marketplace features described here are not live unless a public marketplace address is
          published.
        </p>
      </LegalSection>

      <LegalSection title="Liability">
        <p>
          The site and its content are provided &ldquo;as is&rdquo;, and we do not promise that they are
          complete, accurate or always available. To the extent the law allows, we are not liable for
          losses arising from your use of the site or from relying on it, including any financial loss or
          loss of data. Nothing in these terms limits liability that cannot be limited by law, including
          liability for death or personal injury caused by negligence, or for fraud.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These terms, and any dispute about them or the site, are governed by the law of England and
          Wales. The courts of England and Wales have exclusive jurisdiction, except that if you are a
          consumer you may also have the right to bring a claim in the courts of the part of the UK where
          you live.
        </p>
      </LegalSection>

      <LegalSection title="Contact and changes">
        <p>
          Questions about these terms: {mail}. For artist submissions, partnerships and press, email{" "}
          <a href={`mailto:${contactEmail}`} className="text-white underline-offset-4 hover:underline">
            {contactEmail}
          </a>
          . How we handle personal data, including our Information Commissioner&rsquo;s Office registration{" "}
          {icoRegistration}, is on our{" "}
          <Link href="/privacy" className="text-white underline-offset-4 hover:underline">
            Privacy page
          </Link>
          . We may update these terms; the date at the top shows the latest version.
        </p>
      </LegalSection>
    </PageShell>
  )
}
