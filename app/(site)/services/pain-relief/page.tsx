import type { Metadata } from "next";
import { PainReliefPage } from "@/components/pages/pain-relief-page";
import { JsonLd } from "@/components/shared/json-ld";
import { serviceJsonLd } from "@/content/seo";

const PAIN_RELIEF_DESCRIPTION = "Explore Richmond-area pain relief information for knee, low-back, neck, and joint concerns at Sigma Core Medical Center.";

const PAIN_RELIEF_FAQ_JSON_LD: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.sigmacoremedicalcenter.com/services/pain-relief#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why are knee, low-back, and neck concerns grouped together on this page?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "These concerns are grouped to give you a single place to explore information that may help you understand what\u2019s possible.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Pain Relief in Richmond, VA",
  description: PAIN_RELIEF_DESCRIPTION,
};

export default function PainReliefRoute(): React.ReactElement {
  return (
    <>
      <JsonLd data={PAIN_RELIEF_FAQ_JSON_LD} />
      <JsonLd
        data={serviceJsonLd({
          slug: "pain-relief",
          name: "Pain Relief in Richmond, VA",
          serviceType: "Pain relief care",
          description: PAIN_RELIEF_DESCRIPTION,
        })}
      />
      <PainReliefPage />
    </>
  );
}
