import { TallBracket } from "@/components/pages/shared/page-motifs";

export function NeuropathyDiabeticEvaluation(): React.ReactElement {
  return (
    <section data-mega-section="diabetic-neuropathy-evaluation" id="diabetic-neuropathy-evaluation" className="bg-[#ecebe7] text-navy">
      <div className="mx-auto max-w-[90rem] px-6 py-14 sm:px-10 lg:px-[3.5rem] lg:py-20">
        <div className="max-w-4xl">
          <h2 className="flex items-start gap-4 font-heading text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.05] font-bold tracking-[-0.03em]">
            <TallBracket className="mt-1 h-20 w-5 shrink-0 text-royal sm:h-28" />
            <span>Diabetic Neuropathy Treatment: What to Discuss in an Evaluation</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/85 sm:ml-12 sm:max-w-3xl">
            <p>
              If you live with diabetes and notice numbness, tingling, burning, sensitivity, or balance changes, it can help to note when the symptoms began, where you feel them, and how they affect your daily activities.
            </p>
            <p>
              During an evaluation conversation, a clinician can review your symptoms and health history, ask safety questions, and discuss whether a neuropathy evaluation at Sigma Core may be appropriate. Because neuropathy can have different causes, individualized recommendations depend on your health history and clinical findings.
            </p>
            <p>
              This information is educational and is not a diagnosis. It does not replace care from your diabetes clinician. <a className="font-semibold text-royal underline decoration-2 underline-offset-4 hover:text-royal-hover" href="https://go.sigmacoremedicalcenter.com/">Request a Free Consultation</a> to discuss your symptoms and possible next steps. The consultation link will be https://go.sigmacoremedicalcenter.com/.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
