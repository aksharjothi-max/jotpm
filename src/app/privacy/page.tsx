import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy policy",
  description:
    "How the JotPM Consulting website handles contact information, demonstrations, and unpublished research.",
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
            {site.name} publishes informational pages and interactive
            demonstrations. Search indexing is currently disabled. No
            advertising pixels, analytics suites, or payment processors are
            included in this codebase.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-paper">Contact</h2>
          <p className="mt-3">
            Business inquiries should be sent to{" "}
            <a
              href={`mailto:${site.contact.email}`}
              className="text-paper underline-offset-4 hover:text-gold hover:underline"
            >
              {site.contact.email}
            </a>
            . That address is the company inbox for this website. A personal
            Gmail account is not used for site inquiries.
          </p>
          <p className="mt-3">
            The Discuss Your Business form collects name, work email, business
            name, a short description of what you would like help with, and an
            optional website URL. Submissions are emailed to the company inbox
            when delivery is configured, and are not stored in this
            application. A hidden field is used only to ignore automated spam.
            Do not send confidential information you would not put in ordinary
            email.
          </p>
          <p className="mt-3">
            If email delivery is not configured or a submission cannot be sent,
            the form does not report success. Use{" "}
            <a
              href={`mailto:${site.contact.email}`}
              className="text-paper underline-offset-4 hover:text-gold hover:underline"
            >
              {site.contact.email}
            </a>{" "}
            instead.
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
          <h2 className="font-serif text-2xl text-paper">Other details</h2>
          <p className="mt-3">
            A telephone number and office address are not published. Insights
            articles remain unpublished until they are reviewed.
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
