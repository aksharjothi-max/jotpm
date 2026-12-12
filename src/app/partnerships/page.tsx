import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Partnerships",
  description:
    "Potential collaboration models with agencies, consultants, and advisory firms. These are options, not existing partnership claims.",
  path: "/partnerships",
});

const audiences = [
  "Marketing agencies",
  "Website development agencies",
  "Independent consultants",
  "Accounting and financial advisory firms",
  "Technology service providers",
  "Business process consultants",
];

const models = [
  {
    title: "White-label development",
    body: "Delivery support behind another firm’s client relationship, with scope and ownership agreed in writing.",
  },
  {
    title: "Business intelligence dashboards",
    body: "Measurement and reporting work alongside an existing advisory or operations engagement.",
  },
  {
    title: "Technical project support",
    body: "Targeted implementation help when a partner already owns discovery and client management.",
  },
  {
    title: "Workflow automation",
    body: "Connecting intake, records, and reporting after the partner has defined the operating process.",
  },
  {
    title: "Custom business integrations",
    body: "System-to-system work that a specialist partner does not staff internally.",
  },
  {
    title: "Operational analytics",
    body: "Definition and visualization support for firms that already hold the client relationship.",
  },
  {
    title: "Project-based subcontracting",
    body: "A bounded workstream with a start, an artifact, and a handover—not an open-ended bench.",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <section className="border-b border-line py-20 lg:py-28">
        <Container className="max-w-3xl">
          <Eyebrow>Partnerships</Eyebrow>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
            Collaboration models, not implied alliances.
          </h1>
          <p className="mt-6 text-lg leading-8 text-mist">
            JotPM can work alongside other professional firms when the fit is
            clear. The list below describes potential engagement models. It
            does not represent current partnerships, retainers, or guaranteed
            availability.
          </p>
        </Container>
      </section>

      <section className="bg-light py-20 text-navy">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-serif text-3xl">Who this may be relevant for</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {audiences.map((item) => (
              <li key={item} className="border-b border-navy/10 py-3">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2 className="font-serif text-3xl text-paper">Potential collaboration areas</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {models.map((item) => (
              <article key={item.title} className="border border-line p-6">
                <h3 className="font-serif text-2xl text-paper">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-mist">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-slate py-16">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <p className="max-w-xl text-mist">
            Partnership inquiries are welcome. Capacity is assessed per
            request; nothing on this page is a commitment to accept work.
          </p>
          <Button href="/contact?interest=Partnerships">Partnership inquiry</Button>
        </Container>
      </section>
    </>
  );
}
