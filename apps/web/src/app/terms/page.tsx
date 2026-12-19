import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { LegalContent, type LegalSection } from "@/components/layout/legal-content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing your use of the Bold Minerals platform.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Acceptance of terms",
    body: [
      "By accessing or using the Bold Minerals Gold & Gemstones platform, you agree to be bound by these Terms of Service. If you do not agree, you may not use our services.",
    ],
  },
  {
    heading: "2. Eligibility",
    body: [
      "Our services are intended for verified investors and buyers who meet applicable eligibility and regulatory requirements. Access may be restricted in certain jurisdictions.",
    ],
  },
  {
    heading: "3. No investment advice",
    body: [
      "Information on this platform is provided for general purposes and does not constitute financial, legal or tax advice. Precious-asset investments carry risk, and past performance is not indicative of future results. You should seek independent advice before investing.",
    ],
  },
  {
    heading: "4. Accounts and security",
    body: [
      "You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. Notify us immediately of any unauthorised use.",
    ],
  },
  {
    heading: "5. Acceptable use",
    body: [
      "You agree not to misuse the platform, including attempting to gain unauthorised access, disrupting services, or using the community features to post unlawful, abusive or misleading content.",
    ],
  },
  {
    heading: "6. Intellectual property",
    body: [
      "All content, trademarks and materials on this platform are owned by or licensed to Bold Minerals and may not be used without prior written permission.",
    ],
  },
  {
    heading: "7. Limitation of liability",
    body: [
      "To the maximum extent permitted by law, Bold Minerals shall not be liable for any indirect, incidental or consequential damages arising from your use of the platform.",
    ],
  },
  {
    heading: "8. Changes to these terms",
    body: [
      "We may update these Terms from time to time. Continued use of the platform after changes constitutes acceptance of the revised Terms.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        breadcrumbs={[{ label: "Terms of Service" }]}
        title="Terms of Service"
        description="Last updated: 1 July 2026"
      />
      <LegalContent sections={sections} />
    </>
  );
}
