import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { LegalContent, type LegalSection } from "@/components/layout/legal-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Bold Minerals collects, uses and protects your personal data.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Introduction",
    body: [
      "This Privacy Policy explains how Bold Minerals Gold & Gemstones (\"we\", \"us\") collects, uses, discloses and safeguards your information when you use our website and services. By using our platform, you consent to the practices described here.",
    ],
  },
  {
    heading: "2. Information we collect",
    body: [
      "We collect information you provide directly, such as your name, email, phone number, country and investment preferences when you register or submit a request.",
      "We also collect certain information automatically, including device, browser, operating system, approximate location and pages visited, to improve our services and security.",
    ],
  },
  {
    heading: "3. How we use your information",
    body: [
      "We use your information to provide and improve our services, verify your identity (KYC/AML), communicate with you, process investment requests and comply with legal obligations.",
    ],
  },
  {
    heading: "4. Data security",
    body: [
      "We implement enterprise-grade safeguards including encryption in transit and at rest, access controls, audit logging and continuous monitoring. No method of transmission is completely secure, but we work hard to protect your data.",
    ],
  },
  {
    heading: "5. Data retention",
    body: [
      "We retain personal data only as long as necessary for the purposes described in this policy or as required by applicable law and regulatory obligations.",
    ],
  },
  {
    heading: "6. Your rights",
    body: [
      "Depending on your jurisdiction, you may have rights to access, correct, delete or restrict processing of your personal data. To exercise these rights, contact us at invest@bold minerals.example.",
    ],
  },
  {
    heading: "7. Contact",
    body: [
      "If you have questions about this Privacy Policy, please contact us via the details on our Contact page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        breadcrumbs={[{ label: "Privacy Policy" }]}
        title="Privacy Policy"
        description="Last updated: 1 July 2026"
      />
      <LegalContent sections={sections} />
    </>
  );
}
