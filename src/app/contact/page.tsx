import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Start a business inquiry with JotPM Consulting. The contact form is in a development preview state until an approved email service is configured.",
  path: "/contact",
});

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  return (
    <section className="py-20 lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
            Describe the business challenge.
          </h1>
          <p className="mt-6 text-lg leading-8 text-mist">
            Use this form when you want to discuss operations, reporting,
            digital presence, or automation. Email-based communication will be
            used once a company address is approved.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Email</dt>
              <dd className="mt-1 text-mist">
                {site.contact.email ??
                  "Not published yet. Do not use a personal inbox via this site."}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Telephone</dt>
              <dd className="mt-1 text-mist">
                {site.contact.phone ?? "Not published."}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Office</dt>
              <dd className="mt-1 text-mist">
                {site.contact.address ?? "No public office address."}
              </dd>
            </div>
          </dl>
        </div>
        <Suspense fallback={<ContactForm />}>
          <ContactFormSlot searchParams={searchParams} />
        </Suspense>
      </Container>
    </section>
  );
}

async function ContactFormSlot({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const { interest } = await searchParams;
  return <ContactForm defaultInterest={interest} />;
}
