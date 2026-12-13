import { Suspense } from "react";
import { connection } from "next/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";
import { isContactDeliveryConfigured } from "@/lib/contact";
import { createPageMetadata } from "@/lib/metadata";

const mailtoHref = `mailto:${site.contact.email}?subject=${encodeURIComponent("Business inquiry")}`;

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Discuss your business with JotPM Consulting. Email JotPMConsulting@gmail.com or send a short inquiry.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-20 lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
            Let’s discuss your business.
          </h1>
          <p className="mt-6 text-lg leading-8 text-mist">
            Tell us a little about how you operate and what you want to
            improve. We will follow up by email.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="uppercase tracking-[0.16em] text-gold">Email</dt>
              <dd className="mt-1">
                <a
                  href={mailtoHref}
                  className="text-paper underline-offset-4 hover:text-gold hover:underline"
                >
                  {site.contact.email}
                </a>
              </dd>
            </div>
            {site.contact.phone ? (
              <div>
                <dt className="uppercase tracking-[0.16em] text-gold">Telephone</dt>
                <dd className="mt-1 text-mist">{site.contact.phone}</dd>
              </div>
            ) : null}
            {site.contact.address ? (
              <div>
                <dt className="uppercase tracking-[0.16em] text-gold">Office</dt>
                <dd className="mt-1 text-mist">{site.contact.address}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <Suspense fallback={<MailtoCard />}>
          <ContactSlot />
        </Suspense>
      </Container>
    </section>
  );
}

async function ContactSlot() {
  await connection();
  if (isContactDeliveryConfigured()) {
    return (
      <ContactForm mailtoHref={mailtoHref} companyEmail={site.contact.email} />
    );
  }
  return <MailtoCard />;
}

function MailtoCard() {
  return (
    <div className="border border-line bg-slate p-8">
      <p className="text-sm leading-7 text-mist">
        Prefer email? Send a note to{" "}
        <a
          href={mailtoHref}
          className="text-paper underline-offset-4 hover:text-gold hover:underline"
        >
          {site.contact.email}
        </a>
        . Include your name, business, and how we can help.
      </p>
      <div className="mt-8">
        <Button href={mailtoHref}>Email {site.contact.email}</Button>
      </div>
    </div>
  );
}
