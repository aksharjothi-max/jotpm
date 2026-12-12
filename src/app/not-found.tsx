import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-28">
      <p className="font-mono text-sm text-gold">404</p>
      <h1 className="mt-4 font-serif text-4xl text-paper">Page not found</h1>
      <p className="mt-4 max-w-lg text-mist">
        The page you requested is not part of this site, or it has moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button href="/">Return home</Button>
        <Button href="/contact" variant="secondary">
          Contact
        </Button>
      </div>
    </Container>
  );
}
