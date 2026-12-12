import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy policy",
  description:
    "Draft privacy policy describing how the JotPM Consulting website currently handles information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container width="narrow" className="py-20">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="mt-4 font-serif text-4xl text-paper">Privacy policy</h1>
      <p className="mt-3 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
        Draft for review. This policy is not approved for public launch and
        should be reviewed before indexing is enabled.
      </p>
      <div className="mt-10 space-y-8 text-sm leading-7 text-mist">
        <section>
          <h2 className="font-serif text-2xl text-paper">What this site does</h2>
          <p className="mt-3">
            {site.name} currently publishes informational pages and interactive
            demonstrations. Search indexing is disabled. No advertising pixels,
            analytics suites, or payment processors are included in this
            codebase.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-paper">Contact form</h2>
          <p className="mt-3">
            The contact form is in a development preview state. Submissions are
            not delivered to an inbox until an approved email service and
            destination address are configured. Do not send confidential
            information through the form while it is in preview.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-paper">Demonstrations</h2>
          <p className="mt-3">
            The CRM demonstration may store sample records in your browser’s
            local storage so you can reset or continue a session. That data
            stays on your device. Demonstrations do not transmit emails, create
            live CRM records, or access private research.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-paper">Contact details</h2>
          <p className="mt-3">
            A business email address, telephone number, and office address are
            not published on this site until they are approved. No personal
            Gmail account is connected to the website.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-paper">Changes</h2>
          <p className="mt-3">
            This draft will be replaced when launch-ready legal review is
            complete.
          </p>
        </section>
      </div>
    </Container>
  );
}
