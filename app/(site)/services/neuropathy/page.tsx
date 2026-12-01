import type { Metadata } from "next";
import { NeuropathyPage as NeuropathyPageView } from "@/components/pages/neuropathy/neuropathy-page";
import { NEUROPATHY_PAGE } from "@/content/pages";
import { JsonLd } from "@/components/shared/json-ld";
import { neuropathyFaqJsonLd, serviceJsonLd } from "@/content/seo";

export const metadata: Metadata = {
  title: "Peripheral Neuropathy Treatment in Richmond, VA",
  description:
    "Explore peripheral neuropathy treatment in Richmond, VA through a clinician-led evaluation of numbness, tingling, burning, balance, and daily-function goals.",
};

export default function NeuropathyPage(): React.ReactElement {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          slug: "neuropathy",
          name: "Neuropathy Treatment & Care",
          serviceType: "Neuropathy treatment and care",
          description: NEUROPATHY_PAGE.intro,
        })}
      />
      <JsonLd data={neuropathyFaqJsonLd()} />
      <NeuropathyPageView />
    </>
  );
}