import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Terms",
  description: "Draft terms of use for the JotPM Consulting website. Pending approval.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container width="narrow" className="py-20">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="mt-4 font-serif text-4xl text-paper">Terms of use</h1>
      <p className="mt-3 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
        Draft. These terms are not approved and do not constitute a commercial
        offer.
      </p>
      <div className="mt-10 space-y-8 text-sm leading-7 text-mist">
        <p>
          This website provides information about JotPM Consulting and
          interactive demonstrations that use synthetic data. Demonstrations are
          not production systems, are not authenticated, and should not be used
          to store real customer, employee, or financial records.
        </p>
        <p>
          Nothing on this site is a guarantee of financial results, delivery
          capacity, or partnership availability. Engagements, if any, will be
          scoped in a separate written agreement.
        </p>
        <p>
          Until these terms are reviewed and approved, please treat the site as
          a private preview.
        </p>
      </div>
    </Container>
  );
}
