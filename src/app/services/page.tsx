import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Business consulting, data and analytics, digital development, and automation for organizations that need practical operating improvements.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line py-20 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
              Capabilities organized around the business problem.
            </h1>
          </div>
          <p className="max-w-xl self-end text-lg leading-8 text-mist">
            JotPM is not a website factory, a software shop, a marketing agency,
            or an AI studio. The work starts with how the organization operates,
            then uses strategy, analytics, and technology only where they
            improve that operation.
          </p>
        </Container>
      </section>
      <section className="bg-light py-16 text-navy">
        <Container className="space-y-16">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className={`grid gap-8 border-navy/10 pb-16 lg:grid-cols-[8rem_1fr_1fr] ${
                index < services.length - 1 ? "border-b" : ""
              }`}
            >
              <p className="font-mono text-sm text-navy/40">{service.number}</p>
              <div>
                <h2 className="font-serif text-3xl">{service.name}</h2>
                <p className="mt-4 text-base leading-8 text-navy/70">
                  {service.summary}
                </p>
                <Button href={service.href} className="mt-6" variant="light">
                  Explore {service.shortName}
                </Button>
              </div>
              <ul className="space-y-2 text-sm leading-7">
                {service.capabilities.map((item) => (
                  <li key={item} className="border-b border-navy/10 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Container>
      </section>
      <section className="py-16">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-mist">
            Not sure which division applies? Start with the constraint, not the
            tool.
          </p>
          <Button href="/discuss-your-business">Discuss Your Business</Button>
        </Container>
      </section>
    </>
  );
}
