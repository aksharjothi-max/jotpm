import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

const mailtoHref = `mailto:${site.contact.email}?subject=${encodeURIComponent("Business inquiry")}`;

export const metadata = createPageMetadata({
  title: "Discuss Your Business",
  description:
    "Tell JotPM Consulting about your business. Send a short inquiry or email JotPMConsulting@gmail.com.",
  path: "/discuss-your-business",
});

export default function DiscussYourBusinessPage() {
  return (
    <section className="py-20 lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>Discuss</Eyebrow>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-paper sm:text-5xl">
            Tell us about your business.
          </h1>
          <p className="mt-6 text-lg leading-8 text-mist">
            Share a little about how you operate and what you want help with.
            If the form cannot be delivered, email{" "}
            <a
              href={mailtoHref}
              className="text-paper underline-offset-4 hover:text-gold hover:underline"
            >
              {site.contact.email}
            </a>
            .
          </p>
        </div>
        <ContactForm mailtoHref={mailtoHref} companyEmail={site.contact.email} />
      </Container>
    </section>
  );
}
